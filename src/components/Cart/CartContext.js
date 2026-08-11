'use client';
import { createContext } from 'react';

export const CartContext = createContext({
  cartCount: 0,
  updateCartCount: () => {},
});
