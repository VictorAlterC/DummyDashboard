import { NextResponse } from 'next/server';
import { Product, ProductInsights } from '@/types/product';

export async function GET() {
  try {
    // Fetch products from DummyJSON
    const response = await fetch('https://dummyjson.com/products?limit=0');
    const data = await response.json();
    const products: Product[] = data.products;

    // Calculate
    const insights: ProductInsights = {
      totalProducts: products.length,
      averagePrice: Number((products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(2)),
      averageRating: Number((products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(2)),
      totalStock: products.reduce((sum, p) => sum + p.stock, 0),
      lowStockItems: products.filter(p => p.stock < 10).length,
      categories: [],
      topRatedProducts: []
    };

    // Calculate category
    const categories = [...new Set(products.map(p => p.category))];
    insights.categories = categories.map(category => {
      const categoryProducts = products.filter(p => p.category === category);
      return {
        name: category,
        count: categoryProducts.length,
        averagePrice: Number((categoryProducts.reduce((sum, p) => sum + p.price, 0) / categoryProducts.length).toFixed(2))
      };
    });

    // Get products rates
    insights.topRatedProducts = [...products]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5);

    return NextResponse.json({
      products,
      insights
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}