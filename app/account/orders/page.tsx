"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/app/components/layout/Container';
import { useAuth } from '@/app/context/AuthContext';

// Mock order data type
interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

interface Order {
  id: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
}

// Mock orders data - in a real app, this would come from an API or database
const mockOrders: Order[] = [
  {
    id: 'ORD-2025-001',
    date: '2025-09-25',
    status: 'delivered',
    total: 28.74,
    items: [
      {
        productId: '1',
        name: 'Emzor Paracetamol',
        price: 5.99,
        quantity: 2,
        imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop'
      },
      {
        productId: '6',
        name: 'Emzor Multivitamin',
        price: 12.50,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=800&auto=format&fit=crop'
      },
      {
        productId: '4',
        name: 'Emzor Antihistamine',
        price: 9.99,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1626716493197-adf81f3d1641?q=80&w=800&auto=format&fit=crop'
      }
    ]
  },
  {
    id: 'ORD-2025-002',
    date: '2025-09-15',
    status: 'delivered',
    total: 14.24,
    items: [
      {
        productId: '2',
        name: 'Emzor Vitamin C',
        price: 8.50,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1606889464198-fcb18894cf50?q=80&w=800&auto=format&fit=crop'
      },
      {
        productId: '3',
        name: 'Emzor Cough Syrup',
        price: 7.25,
        quantity: 1,
        imageUrl: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=800&auto=format&fit=crop'
      }
    ]
  }
];

export default function OrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Redirect if not logged in
    if (!isAuthenticated) {
      router.push('/account/login?redirect=/account/orders');
      return;
    }
    
    // In a real app, we'd fetch orders from an API
    // For now, use mock data after a short delay to simulate loading
    const timer = setTimeout(() => {
      setOrders(mockOrders);
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="py-16 text-center">
        <Container>
          <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Please sign in</h1>
            <p className="text-gray-600 mb-6">
              You need to be logged in to view your orders.
            </p>
            <Link
              href="/account/login?redirect=/account/orders"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md font-medium transition-colors"
            >
              Sign In
            </Link>
          </div>
        </Container>
      </div>
    );
  }
  
  // Format date to be more readable
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Get status badge color
  const getStatusBadgeColor = (status: Order['status']) => {
    switch(status) {
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">My Orders</h1>
            <Link href="/account" className="text-blue-600 hover:underline flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
              Back to Account
            </Link>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <p>Loading your orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-gray-400 mx-auto mb-3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <p className="text-gray-600 mb-3">You haven't placed any orders yet.</p>
              <Link
                href="/products"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md text-sm font-medium transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  {/* Order Header */}
                  <div className="p-4 md:p-6 border-b border-gray-200">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="mb-4 md:mb-0">
                        <h2 className="font-semibold text-lg">Order #{order.id}</h2>
                        <p className="text-gray-600 text-sm">Placed on {formatDate(order.date)}</p>
                      </div>
                      <div className="flex items-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(order.status)}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                        <button className="ml-4 text-blue-600 hover:underline text-sm">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Order Items */}
                  <div className="divide-y divide-gray-200">
                    {order.items.map((item) => (
                      <div key={`${order.id}-${item.productId}`} className="flex items-center p-4 md:p-6">
                        <div className="relative w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="ml-4 flex-1">
                          <Link href={`/products/${item.productId}`} className="text-base font-medium hover:text-blue-600 transition-colors">
                            {item.name}
                          </Link>
                          <div className="mt-1 flex justify-between">
                            <div className="text-sm text-gray-500">
                              Qty: {item.quantity} × ${item.price.toFixed(2)}
                            </div>
                            <div className="font-semibold">
                              ${(item.quantity * item.price).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Order Footer */}
                  <div className="bg-gray-50 p-4 md:p-6 flex justify-between items-center">
                    <div>
                      <span className="text-gray-600 text-sm">Total</span>
                      <span className="ml-2 font-semibold">${order.total.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="bg-white border border-gray-300 hover:bg-gray-50 text-sm py-1 px-4 rounded-md transition-colors">
                        Track Order
                      </button>
                      {order.status === 'delivered' && (
                        <button className="bg-white border border-gray-300 hover:bg-gray-50 text-sm py-1 px-4 rounded-md transition-colors">
                          Buy Again
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
