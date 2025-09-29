"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Container from '../components/layout/Container';
import { getCart, clearCart } from '../lib/localStorage';
import { products, CartItem, Product } from '../lib/mockData';
import { useAuth } from '../context/AuthContext';

type ShippingMethod = 'standard' | 'express';
type PaymentMethod = 'card' | 'paypal';

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartProducts, setCartProducts] = useState<(Product & { quantity: number })[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');
  
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  
  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      router.push('/account/login?redirect=checkout');
      return;
    }
    
    // Pre-fill form with user data if available
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.name.split(' ')[0] || '',
        lastName: user.name.split(' ').slice(1).join(' ') || '',
        email: user.email,
        phone: user.phone || '',
        address: user.address || '',
      }));
    }
    
    // Get cart items
    const items = getCart();
    setCartItems(items);
    
    if (items.length === 0) {
      router.push('/cart');
      return;
    }
    
    // Map cart items to products
    const productsWithQuantity = items.map(item => {
      const product = products.find(p => p.id === item.productId);
      return product ? { ...product, quantity: item.quantity } : null;
    }).filter(Boolean) as (Product & { quantity: number })[];
    
    setCartProducts(productsWithQuantity);
    setIsLoading(false);
  }, [isAuthenticated, router, user]);
  
  // Calculate totals
  const subtotal = cartProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
  const shippingCost = shippingMethod === 'standard' ? (subtotal > 50 ? 0 : 5.99) : 12.99;
  const total = subtotal + shippingCost;
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleNextStep = () => {
    setStep(prev => prev + 1);
    window.scrollTo(0, 0);
  };
  
  const handlePrevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate order processing
    setTimeout(() => {
      // Generate random order ID
      const newOrderId = 'ORD-' + Math.random().toString(36).substring(2, 10).toUpperCase();
      setOrderId(newOrderId);
      setOrderComplete(true);
      clearCart(); // Clear the cart after successful order
      setIsSubmitting(false);
    }, 2000);
  };
  
  if (orderComplete) {
    return (
      <div className="py-16">
        <Container>
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-sm text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-green-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your order. We've received your request and are processing it.
            </p>
            <div className="bg-gray-50 p-6 rounded-lg mb-6 text-left">
              <p className="text-sm text-gray-500 mb-1">Order ID:</p>
              <p className="font-medium mb-4">{orderId}</p>
              <p className="text-sm text-gray-500 mb-1">Total Amount:</p>
              <p className="font-medium">${total.toFixed(2)}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/account" className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md font-medium transition-colors">
                View Your Account
              </Link>
              <Link href="/products" className="bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 py-2 px-6 rounded-md font-medium transition-colors">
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
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>
        
        {/* Checkout Steps */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-center">
            <div className={`flex flex-col items-center ${step === 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${step === 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                1
              </div>
              <span className="text-sm">Shipping</span>
            </div>
            <div className={`w-16 h-1 mx-2 ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex flex-col items-center ${step === 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${step === 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                2
              </div>
              <span className="text-sm">Payment</span>
            </div>
            <div className={`w-16 h-1 mx-2 ${step >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
            <div className={`flex flex-col items-center ${step === 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${step === 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                3
              </div>
              <span className="text-sm">Review</span>
            </div>
          </div>
        </div>
        
        {isLoading ? (
          <div className="text-center py-8">
            <p>Loading checkout...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm p-6">
                {/* Step 1: Shipping Information */}
                {step === 1 && (
                  <>
                    <h2 className="text-xl font-semibold mb-6">Shipping Information</h2>
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                            First Name
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                            Last Name
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                          Street Address
                        </label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="col-span-2">
                          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                            City
                          </label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                            State
                          </label>
                          <input
                            type="text"
                            id="state"
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-1">
                            Postal Code
                          </label>
                          <input
                            type="text"
                            id="postalCode"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                          Country
                        </label>
                        <select
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        >
                          <option value="">Select Country</option>
                          <option value="Nigeria">Nigeria</option>
                          <option value="Ghana">Ghana</option>
                          <option value="Kenya">Kenya</option>
                          <option value="South Africa">South Africa</option>
                        </select>
                      </div>
                      
                      <h3 className="text-lg font-medium pt-4 border-t border-gray-200">Shipping Method</h3>
                      
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <input
                            type="radio"
                            id="shipping-standard"
                            name="shipping"
                            value="standard"
                            checked={shippingMethod === 'standard'}
                            onChange={() => setShippingMethod('standard')}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <label htmlFor="shipping-standard" className="ml-3 flex-1">
                            <div className="font-medium">Standard Shipping</div>
                            <div className="text-sm text-gray-500">3-5 business days</div>
                          </label>
                          <div>
                            {subtotal > 50 ? (
                              <span className="text-green-600 font-medium">Free</span>
                            ) : (
                              <span>$5.99</span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <input
                            type="radio"
                            id="shipping-express"
                            name="shipping"
                            value="express"
                            checked={shippingMethod === 'express'}
                            onChange={() => setShippingMethod('express')}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <label htmlFor="shipping-express" className="ml-3 flex-1">
                            <div className="font-medium">Express Shipping</div>
                            <div className="text-sm text-gray-500">1-2 business days</div>
                          </label>
                          <div>$12.99</div>
                        </div>
                      </div>
                      
                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md font-medium transition-colors"
                        >
                          Continue to Payment
                        </button>
                      </div>
                    </form>
                  </>
                )}
                
                {/* Step 2: Payment Information */}
                {step === 2 && (
                  <>
                    <h2 className="text-xl font-semibold mb-6">Payment Information</h2>
                    <form className="space-y-6">
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center">
                          <input
                            type="radio"
                            id="payment-card"
                            name="payment"
                            value="card"
                            checked={paymentMethod === 'card'}
                            onChange={() => setPaymentMethod('card')}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <label htmlFor="payment-card" className="ml-3 flex-1">
                            <div className="font-medium">Credit/Debit Card</div>
                          </label>
                          <div className="flex gap-2">
                            <div className="w-10 h-6 bg-gray-200 rounded"></div>
                            <div className="w-10 h-6 bg-gray-200 rounded"></div>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <input
                            type="radio"
                            id="payment-paypal"
                            name="payment"
                            value="paypal"
                            checked={paymentMethod === 'paypal'}
                            onChange={() => setPaymentMethod('paypal')}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <label htmlFor="payment-paypal" className="ml-3 flex-1">
                            <div className="font-medium">PayPal</div>
                          </label>
                          <div className="w-10 h-6 bg-gray-200 rounded"></div>
                        </div>
                      </div>
                      
                      {paymentMethod === 'card' && (
                        <div className="space-y-4 border-t border-gray-200 pt-4">
                          <div>
                            <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-1">
                              Name on Card
                            </label>
                            <input
                              type="text"
                              id="cardName"
                              name="cardName"
                              value={formData.cardName}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              required
                            />
                          </div>
                          
                          <div>
                            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                              Card Number
                            </label>
                            <input
                              type="text"
                              id="cardNumber"
                              name="cardNumber"
                              value={formData.cardNumber}
                              onChange={handleInputChange}
                              placeholder="1234 5678 9012 3456"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                              required
                            />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="cardExpiry" className="block text-sm font-medium text-gray-700 mb-1">
                                Expiration Date
                              </label>
                              <input
                                type="text"
                                id="cardExpiry"
                                name="cardExpiry"
                                value={formData.cardExpiry}
                                onChange={handleInputChange}
                                placeholder="MM/YY"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                              />
                            </div>
                            <div>
                              <label htmlFor="cardCvc" className="block text-sm font-medium text-gray-700 mb-1">
                                CVC
                              </label>
                              <input
                                type="text"
                                id="cardCvc"
                                name="cardCvc"
                                value={formData.cardCvc}
                                onChange={handleInputChange}
                                placeholder="123"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      )}
                      
                      <div className="pt-4 flex justify-between">
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          className="py-3 px-6 border border-gray-300 hover:bg-gray-50 rounded-md font-medium transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-md font-medium transition-colors"
                        >
                          Continue to Review
                        </button>
                      </div>
                    </form>
                  </>
                )}
                
                {/* Step 3: Review & Complete */}
                {step === 3 && (
                  <>
                    <h2 className="text-xl font-semibold mb-6">Review Your Order</h2>
                    
                    <div className="space-y-6">
                      {/* Shipping Information */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">Shipping Information</h3>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-sm text-blue-600 hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-md">
                          <p>{formData.firstName} {formData.lastName}</p>
                          <p>{formData.address}</p>
                          <p>{formData.city}, {formData.state} {formData.postalCode}</p>
                          <p>{formData.country}</p>
                          <p className="mt-2">{formData.email}</p>
                          <p>{formData.phone}</p>
                        </div>
                      </div>
                      
                      {/* Payment Information */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="font-medium">Payment Method</h3>
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="text-sm text-blue-600 hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-md">
                          {paymentMethod === 'card' ? (
                            <>
                              <p>Credit Card</p>
                              <p>**** **** **** {formData.cardNumber.slice(-4)}</p>
                              <p>Expires: {formData.cardExpiry}</p>
                            </>
                          ) : (
                            <p>PayPal</p>
                          )}
                        </div>
                      </div>
                      
                      {/* Order Items */}
                      <div>
                        <h3 className="font-medium mb-3">Order Items</h3>
                        <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
                          {cartProducts.map(product => (
                            <div key={product.id} className="py-4 flex">
                              <div className="relative w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                <Image
                                  src={product.imageUrl}
                                  alt={product.name}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="ml-4 flex-1">
                                <div className="flex justify-between">
                                  <div>
                                    <h4 className="font-medium">{product.name}</h4>
                                    <p className="text-sm text-gray-500">Qty: {product.quantity}</p>
                                  </div>
                                  <p className="font-medium">${(product.price * product.quantity).toFixed(2)}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <form onSubmit={handleSubmit}>
                        <div className="pt-4 flex justify-between">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="py-3 px-6 border border-gray-300 hover:bg-gray-50 rounded-md font-medium transition-colors"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-md font-medium transition-colors ${
                              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                            }`}
                          >
                            {isSubmitting ? 'Processing...' : 'Place Order'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">{cartProducts.length} items in cart</p>
                  <Link href="/cart" className="text-sm text-blue-600 hover:underline">
                    Edit Cart
                  </Link>
                </div>
                
                <div className="max-h-48 overflow-y-auto mb-4 pr-2">
                  {cartProducts.map(product => (
                    <div key={product.id} className="flex items-center mb-3">
                      <div className="relative w-10 h-10 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                        <Image
                          src={product.imageUrl}
                          alt={product.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="ml-3 flex-1">
                        <div className="flex justify-between">
                          <p className="text-sm font-medium truncate">{product.name}</p>
                          <p className="text-sm">${(product.price * product.quantity).toFixed(2)}</p>
                        </div>
                        <p className="text-xs text-gray-500">Qty: {product.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-semibold">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
