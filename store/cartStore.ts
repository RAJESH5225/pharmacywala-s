import { create } from 'zustand';

export type PaymentMethodId = 'razorpay' | 'cod';

export interface CartProduct {
  id: string;
  name: string;
  packSize: string;
  price: number;
  mrp: number;
  kind?: 'medicine' | 'lab';
}

export interface CartEntry {
  product: CartProduct;
  quantity: number;
}

interface CartState {
  items: Record<string, CartEntry>;
  wishlist: Record<string, CartProduct>;
  paymentMethod: PaymentMethodId;
  prescriptionUri: string | null;
  addItem: (product: CartProduct) => void;
  decrementItem: (productId: string) => void;
  moveToWishlist: (productId: string) => void;
  toggleWishlist: (product: CartProduct) => void;
  moveFromWishlistToCart: (productId: string) => void;
  setPaymentMethod: (method: PaymentMethodId) => void;
  setPrescriptionUri: (uri: string | null) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: {},
  wishlist: {},
  paymentMethod: 'razorpay',
  prescriptionUri: null,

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

  moveToWishlist: (productId) =>
    set((state) => {
      const existing = state.items[productId];
      if (!existing) return state;
      const nextItems = { ...state.items };
      delete nextItems[productId];
      return {
        items: nextItems,
        wishlist: {
          ...state.wishlist,
          [productId]: existing.product,
        },
      };
    }),

  toggleWishlist: (product) =>
    set((state) => {
      const nextWishlist = { ...state.wishlist };
      if (nextWishlist[product.id]) {
        delete nextWishlist[product.id];
      } else {
        nextWishlist[product.id] = product;
      }
      return { wishlist: nextWishlist };
    }),

  moveFromWishlistToCart: (productId) =>
    set((state) => {
      const product = state.wishlist[productId];
      if (!product) return state;
      const nextWishlist = { ...state.wishlist };
      delete nextWishlist[productId];
      const existing = state.items[productId];
      return {
        wishlist: nextWishlist,
        items: {
          ...state.items,
          [productId]: {
            product,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
      };
    }),

  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),

  setPrescriptionUri: (prescriptionUri) => set({ prescriptionUri }),

  clearCart: () => set({ items: {} }),
}));
