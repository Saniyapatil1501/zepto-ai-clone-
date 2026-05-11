import { useState, useEffect } from 'react';
import { products } from '@/lib/data';

type CartItem = typeof products[0] & { qty: number };

const getInitialCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem('zepto_cart');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {}
  }
  return products.slice(0, 4).map(p => ({ ...p, qty: 1 }));
};

export function useCart() {
  const [items, setItemsState] = useState<CartItem[]>(getInitialCart);

  useEffect(() => {
    const onStorage = () => setItemsState(getInitialCart());
    window.addEventListener('storage', onStorage);
    window.addEventListener('cart-updated', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('cart-updated', onStorage);
    };
  }, []);

  const setItems = (newItems: CartItem[] | ((prev: CartItem[]) => CartItem[])) => {
    setItemsState(prev => {
      const updated = typeof newItems === 'function' ? newItems(prev) : newItems;
      localStorage.setItem('zepto_cart', JSON.stringify(updated));
      window.dispatchEvent(new Event('cart-updated'));
      return updated;
    });
  };

  const clearCart = () => {
    localStorage.removeItem('zepto_cart');
    setItemsState([]);
    window.dispatchEvent(new Event('cart-updated'));
  };

  return { items, setItems, clearCart };
}
