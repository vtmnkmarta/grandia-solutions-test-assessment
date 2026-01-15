export interface ProductColor {
  hex_value: string;
  colour_name: string | null;
}

export interface Product {
  id: number;
  name: string;
  brand: string | null;
  category: string | null;
  price: string;
  product_type: string | null;
  image_link: string | null;
  product_colors: ProductColor[];
  [key: string]: unknown;
}