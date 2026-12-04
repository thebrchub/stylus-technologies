
export type ProductCategoryId =
  | "tapes"
  | "clean-room"
  | "autoclave"
  | "stanley"
  | "dewalt"
  | "black-decker"
  | "diamond-cutters"
  | "other";

export type ProductSpecification = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategoryId;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  specifications: ProductSpecification[];
  features: string[];
  applications: string[];
  originalUrl?: string;
  seo: {
    title: string;
    description: string;
  };
};

export type ProductCategory = {
  id: ProductCategoryId;
  name: string;
};
