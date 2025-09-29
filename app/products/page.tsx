"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Container from '../components/layout/Container';
import { products } from '../lib/mockData';
import { addToCart } from '../lib/localStorage';

export default function ProductsPage() {
  const [notification, setNotification] = useState<{message: string; type: 'success' | 'error'} | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{min: number; max: number}>({min: 0, max: 100});
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortOption, setSortOption] = useState('newest');
  
  const router = useRouter();
  
  const handleAddToCart = (productId: string, productName: string) => {
    addToCart(productId);
    setNotification({ message: `${productName} added to your cart!`, type: 'success' });
    
    // Hide notification after 3 seconds
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };
  
  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };
  
  const handlePriceChange = (type: 'min' | 'max', value: string) => {
    const numValue = value === '' ? 0 : Number(value);
    setPriceRange(prev => ({
      ...prev,
      [type]: numValue
    }));
  };
  
  // Apply filters
  const filteredProducts = products.filter(product => {
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }
    
    // Price filter
    if (product.price < priceRange.min || product.price > priceRange.max) {
      return false;
    }
    
    // Stock filter
    if (inStockOnly && !product.inStock) {
      return false;
    }
    
    return true;
  });
  
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-low') {
      return a.price - b.price;
    } else if (sortOption === 'price-high') {
      return b.price - a.price;
    } else if (sortOption === 'name') {
      return a.name.localeCompare(b.name);
    }
    // Default: newest
    return 0; // In our mock data we don't have a date field, so we'll just return the original order
  });
  
  return (
    <>
      {/* Products Header */}
      <section className="bg-blue-50 py-12">
        <Container>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Products
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our range of high-quality pharmaceutical products designed to support your health and wellness journey.
            </p>
          </div>
        </Container>
      </section>
      
      {/* Products Listing */}
      <section className="py-12">
        <Container>
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="w-full md:w-1/4 bg-white p-6 rounded-lg shadow-sm h-fit">
              <h2 className="text-xl font-semibold mb-4">Filter Products</h2>
              
              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Categories</h3>
                <div className="space-y-2">
                  {Array.from(new Set(products.map(p => p.category))).map((category) => (
                    <div key={category} className="flex items-center">
                      <input 
                        type="checkbox" 
                        id={`category-${category}`} 
                        className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                        checked={selectedCategories.includes(category)}
                        onChange={() => handleCategoryChange(category)}
                      />
                      <label htmlFor={`category-${category}`} className="ml-2 text-sm text-gray-700">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Price Range</h3>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="min-price" className="block text-sm text-gray-700 mb-1">
                        Min ($)
                      </label>
                      <input 
                        type="number" 
                        id="min-price"
                        value={priceRange.min}
                        onChange={(e) => handlePriceChange('min', e.target.value)}
                        min="0"
                        className="w-full p-2 border border-gray-300 rounded-md text-sm" 
                        placeholder="0" 
                      />
                    </div>
                    <div>
                      <label htmlFor="max-price" className="block text-sm text-gray-700 mb-1">
                        Max ($)
                      </label>
                      <input 
                        type="number" 
                        id="max-price"
                        value={priceRange.max}
                        onChange={(e) => handlePriceChange('max', e.target.value)}
                        min="0" 
                        className="w-full p-2 border border-gray-300 rounded-md text-sm" 
                        placeholder="100" 
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Availability Filter */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Availability</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="in-stock" 
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" 
                    />
                    <label htmlFor="in-stock" className="ml-2 text-sm text-gray-700">
                      In Stock Only
                    </label>
                  </div>
                </div>
              </div>
              
              {/* Apply Filter Button */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition-colors">
                Apply Filters
              </button>
            </div>
            
            {/* Products Grid */}
            <div className="w-full md:w-3/4">
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">Showing {sortedProducts.length} products</p>
                <select 
                  className="border border-gray-300 rounded-md p-2 text-sm"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
              
              {notification && (
                <div className={`mb-6 p-4 rounded-md ${notification.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {notification.message}
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <p className="text-gray-500 mb-4">No products match your current filters.</p>
                    <button 
                      onClick={() => {
                        setSelectedCategories([]);
                        setPriceRange({min: 0, max: 100});
                        setInStockOnly(false);
                      }}
                      className="text-blue-600 hover:underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                ) : (
                  sortedProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <Link href={`/products/${product.id}`} className="block relative h-64 bg-gray-200">
                      <div className="relative h-full w-full">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                            <span className="text-white font-medium text-lg">Out of Stock</span>
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link href={`/products/${product.id}`} className="block">
                        <h3 className="text-lg font-semibold mb-1 hover:text-blue-600 transition-colors">{product.name}</h3>
                      </Link>
                      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                      <p className="text-gray-600 mb-3 text-sm line-clamp-2">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-blue-600 font-semibold">${product.price.toFixed(2)}</span>
                        <button 
                          className={`py-1.5 px-3 rounded-md text-sm transition-colors ${
                            product.inStock 
                              ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                              : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                          }`}
                          disabled={!product.inStock}
                          onClick={() => product.inStock && handleAddToCart(product.id, product.name)}
                        >
                          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
