// main page for product list, needs > ProductList
'use client';

import { useState, useEffect } from 'react';
import { Product, ProductInsights } from '@/types/product';
import ProductList from '@/components/ProductList';
import ProductDetail from '@/components/ProductDetail';
import InsightsPanel from '@/components/InsightsPanel';
import SearchBar from '@/components/SearchBar'; // We'll create this component

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [insights, setInsights] = useState<ProductInsights | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    // Filter products 
    if (searchQuery.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data.products);
      setFilteredProducts(data.products);
      setInsights(data.insights);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-orange-300 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Product Insights Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Comprehensive overview of product catalog performance
              </p>
            </div>
            <SearchBar
              searchQuery={searchQuery}
              onSearch={handleSearch}
              onClear={handleClearSearch}
              resultCount={filteredProducts.length}
              totalCount={products.length}
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Insights Panel */}
        {insights && <InsightsPanel insights={insights} />}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product List */}
          <div className="lg:col-span-2">
            <ProductList
              products={filteredProducts}
              selectedProduct={selectedProduct}
              onSelectProduct={setSelectedProduct}
              searchQuery={searchQuery}
            />
          </div>

          {/* Product Detail */}
          <div className="lg:col-span-1">
            <ProductDetail
              product={selectedProduct}
              onClearSelection={() => setSelectedProduct(null)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}