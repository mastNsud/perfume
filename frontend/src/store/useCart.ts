import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  documentId: string;
  Name: string;
  Price: number;
  quantity: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  toggleCart: () => void;
  get total(): number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find((i) => i.documentId === item.documentId);
        
        if (existingItem) {
          set({
            items: items.map((i) => 
              i.documentId === item.documentId ? { ...i, quantity: i.quantity + 1 } : i
            )
          });
        } else {
          set({ items: [...items, { ...item, quantity: 1 }] });
        }
        set({ isOpen: true });
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.documentId !== id) });
      },
      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      get total() {
        return get().items.reduce((sum, item) => sum + (item.Price * item.quantity), 0);
      }
    }),
    {
      name: 'kannauj-cart-storage',
    }
  )
);
