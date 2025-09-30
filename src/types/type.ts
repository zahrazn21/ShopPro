export interface Product {
  id: number | string;
  name: string;
  description: string;
  price: number;
  discount?: number;
  final_price: number;
  rating: number;
  in_stock: boolean;
  category: string;
  image_url: string;
  image_alt: string;
  similar_products?: string[];
}

export interface Category  {
      id: number;
      title: string;
      image_url: string
    }

export interface ProductList {
  products: Product[];
}
