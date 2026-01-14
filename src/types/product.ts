export type ProductStatus = "active" | "out-of-stock";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  brand: string;
  stock: number;
  rating: number;
  status: ProductStatus;
}
