// types/product.ts
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductInsights {
  totalProducts: number;
  averagePrice: number;
  averageRating: number;
  totalStock: number;
  lowStockItems: number;
  categories: {
    name: string;
    count: number;
    averagePrice: number;
  }[];
  topRatedProducts: Product[];
}