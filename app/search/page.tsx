"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Container from '../components/layout/Container';
import { useSearch } from '../context/SearchContext';
import { addToCart } from '../lib/localStorage';
import { Product } from '../lib/mockData';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const { performSearch } = useSearch();
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState<{message: string; type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    if (query) {
      setIsLoading(true);
      const results = performSearch(query);
      setSearchResults(results);
      setIsLoading(false);
    } else {
      setSearchResults([]);
      setIsLoading(false);
    }
  }, [query, performSearch]);

  const handleAddToCart = (productId: string, productName: string) => {
    addToCart(productId);
    setNotification({ message: `${productName} added to your cart!`, type: 'success' });
    
    // Hide notification after 3 seconds
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  return (
    <div className="py-12">
      <Container>
        <h1 className="text-3xl font-bold mb-2">Search Results</h1>
        <p className="text-gray-600 mb-8">
          {searchResults.length} results for "{query}"
        </p>

        {notification && (
          <div className={`mb-6 p-4 rounded-md ${notification.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {notification.message}
          </div>
        )}
        
        {isLoading ? (
          <div className="text-center py-12">
            <p>Loading search results...</p>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mx-auto mb-4 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <h2 className="text-xl font-semibold mb-2">No results found</h2>
            <p className="text-gray-600 mb-6">
              We couldn't find any products matching "{query}". Please try a different search term.
            </p>
            <Link href="/products" className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md transition-colors">
              View All Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((product) => (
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
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="py-12">
        <Container>
          <div className="text-center py-12">
            <p>Loading search results...</p>
          </div>
        </Container>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
