"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Container from '../components/layout/Container';
import { getCart, updateCartItemQuantity, removeFromCart, clearCart } from '../lib/localStorage';
import { products, CartItem, Product } from '../lib/mockData';
import { useAuth } from '../context/AuthContext';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartProducts, setCartProducts] = useState<(Product & { quantity: number })[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Get cart items from localStorage
    const items = getCart();
    setCartItems(items);
    
    // Map cart items to products
    const productsWithQuantity = items.map(item => {
      const product = products.find(p => p.id === item.productId);
      return product ? { ...product, quantity: item.quantity } : null;
    }).filter(Boolean) as (Product & { quantity: number })[];
    
    setCartProducts(productsWithQuantity);
    setIsLoading(false);
  }, []);
  
  const handleQuantityChange = (productId: string, quantity: number) => {
    if (quantity <= 0) return;
    
    updateCartItemQuantity(productId, quantity);
    
    // Update local state
    setCartItems(prev => 
      prev.map(item => 
        item.productId === productId ? { ...item, quantity } : item
      )
    );
    
    setCartProducts(prev => 
      prev.map(product => 
        product.id === productId ? { ...product, quantity } : product
      )
    );
  };
  
  const handleRemoveItem = (productId: string) => {
    removeFromCart(productId);
    
    // Update local state
    setCartItems(prev => prev.filter(item => item.productId !== productId));
    setCartProducts(prev => prev.filter(product => product.id !== productId));
  };
  
  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push('/account/login?redirect=checkout');
    } else {
      router.push('/checkout');
    }
  };
  
  // Calculate totals
  const subtotal = cartProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  // Empty cart view
  if (cartProducts.length === 0 && !isLoading) {
    return (
      <div className="py-16">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-gray-400 mx-auto mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
              <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
              <p className="text-gray-600 mb-6">
                Looks like you haven't added any products to your cart yet.
              </p>
              <Link 
                href="/products" 
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-md font-medium transition-colors inline-block"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-12">
      <Container>
        <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              {isLoading ? (
                <div className="p-8 text-center">
                  <p>Loading cart...</p>
                </div>
              ) : (
                <>
                  {/* Cart Header */}
                  <div className="hidden md:grid md:grid-cols-12 bg-gray-50 p-4 border-b border-gray-200">
                    <div className="col-span-6 font-medium">Product</div>
                    <div className="col-span-2 font-medium text-center">Price</div>
                    <div className="col-span-2 font-medium text-center">Quantity</div>
                    <div className="col-span-2 font-medium text-right">Subtotal</div>
                  </div>
                  
                  {/* Cart Items */}
                  <div className="divide-y divide-gray-200">
                    {cartProducts.map(product => (
                      <div key={product.id} className="p-4 md:grid md:grid-cols-12 md:items-center">
                        {/* Product Info */}
                        <div className="col-span-6 flex items-center">
                          <div className="relative w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                              src={product.imageUrl}
                              alt={product.name}
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </div>
                          <div className="ml-4">
                            <h3 className="font-medium">{product.name}</h3>
                            <p className="text-sm text-gray-500">{product.category}</p>
                            <button 
                              onClick={() => handleRemoveItem(product.id)}
                              className="text-sm text-red-600 hover:underline mt-1 md:hidden"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        
                        {/* Price */}
                        <div className="col-span-2 text-center mt-2 md:mt-0">
                          <div className="md:hidden text-sm text-gray-500">Price:</div>
                          <div>${product.price.toFixed(2)}</div>
                        </div>
                        
                        {/* Quantity */}
                        <div className="col-span-2 flex justify-center mt-2 md:mt-0">
                          <div className="flex items-center">
                            <button 
                              onClick={() => handleQuantityChange(product.id, product.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md hover:bg-gray-100"
                              disabled={product.quantity <= 1}
                            >
                              -
                            </button>
                            <div className="w-10 h-8 border-t border-b border-gray-300 flex items-center justify-center">
                              {product.quantity}
                            </div>
                            <button 
                              onClick={() => handleQuantityChange(product.id, product.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        
                        {/* Subtotal */}
                        <div className="col-span-2 text-right mt-2 md:mt-0">
                          <div className="md:hidden text-sm text-gray-500">Subtotal:</div>
                          <div className="font-medium">${(product.price * product.quantity).toFixed(2)}</div>
                          <button 
                            onClick={() => handleRemoveItem(product.id)}
                            className="text-sm text-red-600 hover:underline mt-1 hidden md:inline-block"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Cart Footer */}
                  <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-between">
                    <Link href="/products" className="text-blue-600 hover:underline flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                      </svg>
                      Continue Shopping
                    </Link>
                    <button 
                      onClick={() => {
                        clearCart();
                        setCartItems([]);
                        setCartProducts([]);
                      }}
                      className="text-gray-600 hover:text-red-600 transition-colors"
                    >
                      Clear Cart
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
              </div>
              
              <button
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium transition-colors"
              >
                Proceed to Checkout
              </button>
              
              <div className="mt-6 text-sm text-gray-500">
                <p className="mb-2">We accept:</p>
                <div className="flex gap-2 flex-wrap">
                  {/* Visa */}
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-5">
                      <path fill="#1A1F71" d="M8.5 6.5h7v11h-7z"/>
                      <path fill="#FFFFFF" d="M9.5 7.5h5v9h-5z"/>
                      <path fill="#1A1F71" d="M10.5 8.5h3v7h-3z"/>
                      <text x="12" y="13" textAnchor="middle" fontSize="6" fill="#1A1F71" fontWeight="bold">VISA</text>
                    </svg>
                  </div>
                  
                  {/* Mastercard */}
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-5">
                      <circle cx="9" cy="12" r="6" fill="#EB001B"/>
                      <circle cx="15" cy="12" r="6" fill="#F79E1B"/>
                      <path d="M12 6.5c1.5 0 2.8.8 3.5 2-1.4 1.4-3.5 1.4-4.9 0-.7-1.2 2-2 3.4-2z" fill="#FF5F00"/>
                    </svg>
                  </div>
                  
                  {/* American Express */}
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-5">
                      <rect width="24" height="16" fill="#006FCF"/>
                      <text x="12" y="10" textAnchor="middle" fontSize="4" fill="white" fontWeight="bold">AMEX</text>
                    </svg>
                  </div>
                  
                  {/* PayPal */}
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-5">
                      <path fill="#0070BA" d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.543-.68c-.608-.685-1.46-1.07-2.53-1.07H9.89c-.524 0-.968.382-1.05.9L7.2 19.337h4.576c.524 0 .968-.382 1.05-.9l1.12-7.106h2.19c2.57 0 4.578-.543 5.69-1.81.608-.685.95-1.46 1.012-2.42.023-.143.047-.288.077-.437z"/>
                    </svg>
                  </div>
                  
                  {/* Apple Pay */}
                  <div className="w-12 h-8 bg-black border border-gray-200 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-6 h-4">
                      <path fill="white" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </div>
                  
                  {/* Google Pay */}
                  <div className="w-12 h-8 bg-white border border-gray-200 rounded flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-5">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
