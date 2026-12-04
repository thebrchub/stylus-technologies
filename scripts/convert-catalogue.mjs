
import fs from "node:fs";
import path from "node:path";

const input = path.resolve(
  "stylus-complete-product-catalogue.json"
);

const output = path.resolve("src/data/products.ts");

if (!fs.existsSync(input)) {
  throw new Error(
    "Catalogue JSON not found. Place stylus-complete-product-catalogue.json in the project root."
  );
}

const source = JSON.parse(fs.readFileSync(input, "utf8"));
const records = source.products ?? [];

const categoryInfo = {
  tapes: { id: "tapes", name: "Tapes" },
  "clean-room-applications": {
    id: "clean-room",
    name: "Clean Room Applications"
  },
  "autoclave-application": {
    id: "autoclave",
    name: "Autoclave Application"
  },
  "stanley-hand-tools": {
    id: "stanley",
    name: "Stanley Hand Tools"
  },
  "dewalt-power-tools": {
    id: "dewalt",
    name: "Dewalt Power Tools"
  },
  "black-decker-range": {
    id: "black-decker",
    name: "BLACK & DECKER Range"
  },
  "diamond-coated-cutters": {
    id: "diamond-cutters",
    name: "Diamond Coated Cutters"
  },
  "other-specialties": {
    id: "other",
    name: "Other Specialties"
  }
};

const clean = value =>
  String(value ?? "").replace(/\s+/g, " ").trim();

const slugFromUrl = url =>
  new URL(url).pathname.split("/").filter(Boolean).at(-1);

function getCategory(record) {
  const slug = slugFromUrl(record.url).toLowerCase();
  const title = clean(record.title).toLowerCase();

  // The old Stanley listing contains some Dewalt products.
  if (
    record.category === "stanley-hand-tools" &&
    (slug.startsWith("dewalt-") || title.includes("dewalt"))
  ) {
    return categoryInfo["dewalt-power-tools"];
  }

  return categoryInfo[record.category] ?? categoryInfo["other-specialties"];
}

function getProductDescription(record) {
  const text = clean(record.pageText);
  const title = clean(record.title);

  const scriptEnd = text.indexOf("function slideImage");
  const searchFrom = scriptEnd >= 0 ? scriptEnd : 0;

  const titleIndex = text.indexOf(title, searchFrom);
  if (titleIndex < 0) return "";

  let section = text.slice(titleIndex + title.length);

  section = section.replace(
    /^\s*(Home|Products|Tapes|Clean Room Applications|Autoclave Application|Stanley Hand Tools|Dewalt Power Tools|BLACK & DECKER Range|Other Specialties)\s*/i,
    ""
  );

  const endMarkers = [
    "Get Enquiry",
    "Related Products"
  ];

  const endPositions = endMarkers
    .map(marker => section.indexOf(marker))
    .filter(index => index >= 0);

  if (endPositions.length) {
    section = section.slice(0, Math.min(...endPositions));
  }

  // Remove specification values already represented separately.
  for (const spec of record.specifications ?? []) {
    section = section.replace(
      new RegExp(
        `${spec.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*${spec.value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
        "gi"
      ),
      " "
    );
  }

  return clean(section);
}

function getProductImages(record) {
  const images = record.images ?? [];

  return images
    .filter(image => {
      if (!image.src) return false;

      const src = image.src.toLowerCase();
      const alt = clean(image.alt).toLowerCase();

      return (
        src.includes("/assets/uploads/") &&
        !src.includes("logo") &&
        !src.includes("footer") &&
        !alt.includes("logo")
      );
    })
    .map(image => image.src)
    .filter((src, index, all) => all.indexOf(src) === index)
    .slice(0, 4);
}

function makeProduct(record) {
  const category = getCategory(record);
  const name = clean(record.title);
  const slug = slugFromUrl(record.url);

  const description = getProductDescription(record);

  const specifications = (record.specifications ?? [])
    .filter(spec => clean(spec.label) && clean(spec.value))
    .map(spec => ({
      label: clean(spec.label),
      value: clean(spec.value)
    }));

  const images = getProductImages(record);

  return {
    id: slug,
    slug,
    name,
    category: category.id,
    shortDescription:
      description.slice(0, 180) ||
      `Explore ${name} from Stylus Technologies. Contact our team for product information and sourcing assistance.`,
    description:
      description ||
      `Contact Stylus Technologies for further information about ${name} and your specific sourcing requirements.`,
    image: images[0] ?? "",
    gallery: images,
    specifications,
    features: [],
    applications: [],
    originalUrl: record.url,
    seo: {
      title: `${name} | Stylus Technologies`,
      description:
        `Explore ${name} from Stylus Technologies. Contact our team for product information and sourcing assistance.`
    }
  };
}

const unique = new Map();

for (const record of records) {
  if (!record.url || !record.title) continue;

  const product = makeProduct(record);
  unique.set(product.slug, product);
}

const products = [...unique.values()];

const categories = Object.values(categoryInfo);

const fileContent = `import type { Product, ProductCategory } from "../types/product";

export const categories: ProductCategory[] = ${JSON.stringify(categories, null, 2)};

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export const getProductBySlug = (slug: string) =>
  products.find(product => product.slug === slug || product.id === slug);

export const getCategoryName = (categoryId: Product["category"]) =>
  categories.find(category => category.id === categoryId)?.name ?? "Products";
`;

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, fileContent, "utf8");

const report = Object.values(categoryInfo).map(category => ({
  category: category.name,
  count: products.filter(product => product.category === category.id).length
}));

console.log("\\nCatalogue conversion complete.");
console.table(report);
console.log("Total unique products:", products.length);
console.log("Output:", output);
