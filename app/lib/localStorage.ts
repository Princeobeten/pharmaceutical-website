import { CartItem } from './mockData';
import type { User } from './mockData';

export type { User };

// Type-safe localStorage utilities
const CART_KEY = 'emzor_cart';
const USER_KEY = 'emzor_user';

// Check if we're on the client-side before accessing localStorage
const isClient = typeof window !== 'undefined';

// Cart functions
export const getCart = (): CartItem[] => {
  if (!isClient) return [];
  
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Error getting cart from localStorage:', error);
    return [];
  }
};

export const saveCart = (cart: CartItem[]): void => {
  if (!isClient) return;
  
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

export const addToCart = (productId: string, quantity: number = 1): void => {
  const cart = getCart();
  const existingItem = cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  
  saveCart(cart);
};

export const removeFromCart = (productId: string): void => {
  const cart = getCart();
  const updatedCart = cart.filter(item => item.productId !== productId);
  saveCart(updatedCart);
};

export const updateCartItemQuantity = (productId: string, quantity: number): void => {
  if (quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  
  const cart = getCart();
  const existingItem = cart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity = quantity;
    saveCart(cart);
  }
};

export const clearCart = (): void => {
  if (!isClient) return;
  localStorage.removeItem(CART_KEY);
};

// User functions
export const getUser = (): User | null => {
  if (!isClient) return null;
  
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error getting user from localStorage:', error);
    return null;
  }
};

export const saveUser = (user: User): void => {
  if (!isClient) return;
  
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user to localStorage:', error);
  }
};

export const logoutUser = (): void => {
  if (!isClient) return;
  localStorage.removeItem(USER_KEY);
};
