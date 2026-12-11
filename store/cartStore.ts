import { create } from 'zustand';

import { MedicineProduct } from '@/constants/catalog';

export interface CartEntry {
  product: MedicineProduct;
  quantity: number;
}

interface CartState {
  items: Record<string, CartEntry>;
  addItem: (product: MedicineProduct) => void;
  decrementItem: (productId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: {},

  addItem: (product) =>
    set((state) => {
      const existing = state.items[product.id];
      return {
        items: {
          ...state.items,
          [product.id]: {
            product,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
      };
    }),

  decrementItem: (productId) =>
    set((state) => {
      const existing = state.items[productId];
      if (!existing) return state;
      if (existing.quantity <= 1) {
        const next = { ...state.items };
        delete next[productId];
        return { items: next };
      }
      return {
        items: {
          ...state.items,
          [productId]: { ...existing, quantity: existing.quantity - 1 },
        },
      };
    }),

  clearCart: () => set({ items: {} }),
}));
