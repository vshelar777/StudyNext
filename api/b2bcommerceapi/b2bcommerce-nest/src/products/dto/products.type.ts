export type ProductImages = {
  [color: string]: string;
};

export type Product = {
  id: number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  images: ProductImages;
};

export type ProductsType = Product[];
