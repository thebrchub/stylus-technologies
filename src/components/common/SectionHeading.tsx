import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-3xl mb-10 ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          {eyebrow}
        </p>
      )}

      <h2 className="font-heading text-3xl font-bold leading-tight text-charcoal sm:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-8 text-gray-600">
          {description}
        </p>
      )}

      {children}
    </div>
  );
}
