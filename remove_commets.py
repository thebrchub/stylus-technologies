import argparse
import io
import json
import re
import subprocess
import sys
import tokenize
from pathlib import Path


SOURCE_EXTENSIONS = {
    ".cjs",
    ".css",
    ".htm",
    ".html",
    ".js",
    ".jsx",
    ".mjs",
    ".py",
    ".scss",
    ".svg",
    ".ts",
    ".tsx",
    ".xml",
}

LICENSE_PATTERN = re.compile(
    r"copyright|license|spdx-license-identifier|@preserve|@license",
    re.IGNORECASE,
)

TYPESCRIPT_COMMENT_RANGES = r"""
const ts = require("typescript");
const extension = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk => input += chunk);
process.stdin.on("end", () => {
  const scriptKind = extension === ".tsx" ? ts.ScriptKind.TSX
    : extension === ".jsx" ? ts.ScriptKind.JSX
    : extension === ".js" || extension === ".mjs" || extension === ".cjs"
      ? ts.ScriptKind.JS : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(
    "source" + extension,
    input,
    ts.ScriptTarget.Latest,
    true,
    scriptKind
  );
  const ranges = [];
  const foundRanges = new Set();
  const isLicense = value =>
    value.startsWith("/*!") ||
    /copyright|license|spdx-license-identifier|@preserve|@license/i.test(value);

  function visit(node) {
    for (const getRanges of [
      ts.getLeadingCommentRanges,
      ts.getTrailingCommentRanges,
    ]) {
      const position =
        getRanges === ts.getLeadingCommentRanges ? node.pos : node.end;
      for (const range of getRanges(input, position) || []) {
        const key = `${range.pos}:${range.end}`;
        const value = input.slice(range.pos, range.end);
        if (!foundRanges.has(key) && !isLicense(value)) {
          foundRanges.add(key);
          ranges.push({
            start: range.pos,
            end: range.end,
            kind: "comment",
          });
        }
      }
    }

    if (ts.isJsxExpression(node) && node.expression === undefined) {
      const start = node.getStart(sourceFile);
      const end = node.end;
      const value = input.slice(start, end);
      if (
        /^\{\s*\/\*[\s\S]*?\*\/\s*\}$/.test(value) &&
        !isLicense(value) &&
        !foundRanges.has(`${start}:${end}`)
      ) {
        foundRanges.add(`${start}:${end}`);
        ranges.push({ start, end, kind: "jsx" });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);

  process.stdout.write(JSON.stringify(ranges));
});
"""


def is_license_comment(comment):
    return comment.startswith("/*!") or LICENSE_PATTERN.search(comment) is not None


def line_breaks(value):
    return re.sub(r"[^\r\n]", "", value)


def comment_replacement(source, start, end, kind):
    removed = source[start:end]
    if kind == "whole_line":
        return ""
    if kind == "jsx":
        return line_breaks(removed)

    start_of_line = max(source.rfind("\n", 0, start), source.rfind("\r", 0, start)) + 1
    end_of_line = len(source)
    for newline in ("\n", "\r"):
        position = source.find(newline, end)
        if position != -1:
            end_of_line = min(end_of_line, position)

    prefix = source[start_of_line:start]
    suffix = source[end:end_of_line]
    if not prefix.strip() and not suffix.strip():
        return line_breaks(removed)
    if not suffix.strip():
        return line_breaks(removed)
    if "\n" in removed or "\r" in removed:
        return line_breaks(removed)

    previous = source[start - 1] if start else ""
    following = source[end] if end < len(source) else ""
    if previous and following and not previous.isspace() and not following.isspace():
        return " "
    return ""


def remove_ranges(source, ranges):
    if not ranges:
        return source, 0

    normalized = []
    for start, end, kind in ranges:
        if kind in {"comment", "jsx"}:
            start_of_line = max(
                source.rfind("\n", 0, start),
                source.rfind("\r", 0, start),
            ) + 1
            end_of_line = len(source)
            for newline in ("\n", "\r"):
                position = source.find(newline, end)
                if position != -1:
                    end_of_line = min(end_of_line, position)
            prefix = source[start_of_line:start]
            suffix = source[end:end_of_line]
            if not suffix.strip():
                if not prefix.strip() and not suffix.strip():
                    start = start_of_line
                    end = end_of_line
                    if source.startswith("\r\n", end):
                        end += 2
                    elif end < len(source) and source[end] in "\r\n":
                        end += 1
                    kind = "whole_line"
                elif kind == "comment":
                    while start > start_of_line and source[start - 1] in " \t":
                        start -= 1
                    end = end_of_line
        normalized.append((start, end, kind))

    ranges = sorted(normalized, key=lambda item: (item[0], item[1]))
    merged = []
    for start, end, kind in ranges:
        if merged and start < merged[-1][1]:
            if end > merged[-1][1]:
                merged[-1] = (merged[-1][0], end, merged[-1][2])
            continue
        merged.append((start, end, kind))

    pieces = []
    previous = 0
    for start, end, kind in merged:
        pieces.append(source[previous:start])
        pieces.append(comment_replacement(source, start, end, kind))
        previous = end
    pieces.append(source[previous:])
    return "".join(pieces), len(merged)


def remove_typescript_comments(source, extension):
    result = subprocess.run(
        ["node", "-e", TYPESCRIPT_COMMENT_RANGES, extension],
        input=source.encode("utf-8"),
        capture_output=True,
        check=True,
    )
    ranges = json.loads(result.stdout.decode("utf-8"))

    def python_index(utf16_offset):
        units = 0
        for index, character in enumerate(source):
            if units == utf16_offset:
                return index
            units += 2 if ord(character) > 0xFFFF else 1
        if units == utf16_offset:
            return len(source)
        raise ValueError(f"Invalid TypeScript source offset: {utf16_offset}")

    return remove_ranges(
        source,
        [
            (
                python_index(item["start"]),
                python_index(item["end"]),
                item["kind"],
            )
            for item in ranges
        ],
    )


def remove_css_comments(source, line_comments=False):
    ranges = []
    index = 0
    quote = None
    while index < len(source):
        character = source[index]
        if quote:
            if character == "\\":
                index += 2
                continue
            if character == quote:
                quote = None
            index += 1
            continue
        if character in {"'", '"'}:
            quote = character
            index += 1
            continue
        if source.startswith("/*", index):
            end_marker = source.find("*/", index + 2)
            end = len(source) if end_marker == -1 else end_marker + 2
            comment = source[index:end]
            if not is_license_comment(comment):
                ranges.append((index, end, "comment"))
            index = end
            continue
        if line_comments and source.startswith("//", index):
            end = index + 2
            while end < len(source) and source[end] not in "\r\n":
                end += 1
            comment = source[index:end]
            if not is_license_comment(comment):
                ranges.append((index, end, "comment"))
            index = end
            continue
        index += 1
    return remove_ranges(source, ranges)


def remove_markup_comments(source):
    ranges = []
    index = 0
    quote = None
    while index < len(source):
        character = source[index]
        if quote:
            if character == "\\":
                index += 2
                continue
            if character == quote:
                quote = None
            index += 1
            continue
        if character in {"'", '"'}:
            quote = character
            index += 1
            continue
        if source.startswith("<!--", index):
            end_marker = source.find("-->", index + 4)
            end = len(source) if end_marker == -1 else end_marker + 3
            comment = source[index:end]
            if not is_license_comment(comment):
                ranges.append((index, end, "jsx"))
            index = end
            continue
        index += 1
    return remove_ranges(source, ranges)


def remove_python_comments(source):
    ranges = []
    lines = source.splitlines(keepends=True)
    line_offsets = []
    offset = 0
    for line in lines:
        line_offsets.append(offset)
        offset += len(line)

    try:
        tokens = tokenize.generate_tokens(io.StringIO(source).readline)
        for token in tokens:
            if token.type != tokenize.COMMENT:
                continue
            start_line, start_column = token.start
            end_line, end_column = token.end
            start = line_offsets[start_line - 1] + start_column
            end = line_offsets[end_line - 1] + end_column
            comment = source[start:end]
            if start_line == 1 and comment.startswith("#!"):
                continue
            if not is_license_comment(comment):
                ranges.append((start, end, "comment"))
    except (tokenize.TokenError, IndentationError):
        raise

    return remove_ranges(source, ranges)


def transform(source, extension):
    if extension in {".js", ".jsx", ".mjs", ".cjs", ".ts", ".tsx"}:
        return remove_typescript_comments(source, extension)
    if extension in {".css", ".scss"}:
        return remove_css_comments(source, line_comments=extension == ".scss")
    if extension in {".html", ".htm", ".svg", ".xml"}:
        return remove_markup_comments(source)
    if extension == ".py":
        return remove_python_comments(source)
    return source, 0


def tracked_source_files(root):
    result = subprocess.run(
        ["git", "ls-files", "-z"],
        cwd=root,
        capture_output=True,
        check=True,
    )
    for raw_path in result.stdout.split(b"\0"):
        if not raw_path:
            continue
        relative = Path(raw_path.decode("utf-8"))
        if relative.suffix.lower() not in SOURCE_EXTENSIONS:
            continue
        path = root / relative
        if path.is_file() and not path.is_symlink():
            yield path


def main():
    parser = argparse.ArgumentParser(
        description="Remove non-license comments from tracked source files."
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Report files that would change without writing them.",
    )
    args = parser.parse_args()
    root = Path(__file__).resolve().parent
    changed = []

    for path in tracked_source_files(root):
        original = path.read_bytes().decode("utf-8")
        updated, count = transform(original, path.suffix.lower())
        if updated == original:
            continue
        changed.append((path.relative_to(root), count))
        if not args.check:
            path.write_bytes(updated.encode("utf-8"))

    for relative, count in changed:
        print(f"{'Would update' if args.check else 'Updated'} {relative} ({count} comment blocks)")
    print(f"{'Would update' if args.check else 'Updated'} {len(changed)} files.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, subprocess.CalledProcessError, tokenize.TokenError, IndentationError) as error:
        print(f"remove_comments.py: {error}", file=sys.stderr)
        raise SystemExit(1)
