"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '../lib/mockData';

interface SearchContextType {
  searchQuery: string;
  searchResults: Product[];
  isSearching: boolean;
  handleSearch: (query: string) => void;
  clearSearch: () => void;
  performSearch: (query: string) => Product[];
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const router = useRouter();
  
  // Function to perform search
  const performSearch = (query: string): Product[] => {
    // This will be imported and used in the actual implementation
    const { products } = require('../lib/mockData');
    
    if (!query.trim()) {
      return [];
    }
    
    const normalizedQuery = query.toLowerCase().trim();
    
    return products.filter((product: Product) => 
      product.name.toLowerCase().includes(normalizedQuery) || 
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    );
  };
  
  // Function to handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
    
    if (!query.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }
    
    const results = performSearch(query);
    setSearchResults(results);
    setIsSearching(false);
    
    // Navigate to search results page
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };
  
  // Function to clear search
  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearching(false);
  };
  
  return (
    <SearchContext.Provider 
      value={{
        searchQuery,
        searchResults,
        isSearching,
        handleSearch,
        clearSearch,
        performSearch
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  
  return context;
}
