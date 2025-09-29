"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Container from '@/app/components/layout/Container';
import { useAuth } from '@/app/context/AuthContext';

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  
  useEffect(() => {
    // Redirect if not logged in
    if (!isAuthenticated) {
      router.push('/account/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="py-16 text-center">
        <Container>
          <div className="max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-4">Please sign in</h1>
            <p className="text-gray-600 mb-6">
              You need to be logged in to view your account page.
            </p>
            <Link
              href="/account/login"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md font-medium transition-colors"
            >
              Sign In
            </Link>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">My Account</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-1">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
              </div>
              
              <ul className="space-y-2">
                <li>
                  <Link href="/account" className="block py-2 px-3 bg-blue-50 text-blue-600 rounded-md font-medium">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/account/orders" className="block py-2 px-3 hover:bg-gray-50 hover:text-blue-600 rounded-md transition-colors">
                    My Orders
                  </Link>
                </li>
                <li>
                  <Link href="/account/settings" className="block py-2 px-3 hover:bg-gray-50 hover:text-blue-600 rounded-md transition-colors">
                    Account Settings
                  </Link>
                </li>
                <li>
                  <button
                    onClick={logout}
                    className="w-full text-left py-2 px-3 hover:bg-red-50 hover:text-red-600 rounded-md transition-colors"
                  >
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
            
            {/* Main Content */}
            <div className="md:col-span-2">
              {/* Account Overview */}
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Account Overview</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Name</p>
                    <p className="font-medium">{user?.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email</p>
                    <p className="font-medium">{user?.email}</p>
                  </div>
                  {user?.phone && (
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Phone</p>
                      <p className="font-medium">{user.phone}</p>
                    </div>
                  )}
                  {user?.address && (
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Address</p>
                      <p className="font-medium">{user.address}</p>
                    </div>
                  )}
                </div>
                <div className="mt-6">
                  <Link href="/account/settings" className="text-blue-600 hover:underline font-medium">
                    Edit Information
                  </Link>
                </div>
              </div>
              
              {/* Recent Orders */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
                
                <div className="border border-gray-200 rounded-md p-8 text-center">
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
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
