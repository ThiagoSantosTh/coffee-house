import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import {
  DELIVERY_FEE,
  DELIVERY_FEE_PROMO,
  MILK_EXTRA,
  PRODUCTS,
  SIZE_EXTRA,
  type Milk,
  type Product,
  type Size,
} from './data';

export type CartItem = { key: string; product: Product; size?: Size; milk?: Milk; qty: number };
export type Mode = 'delivery' | 'pickup';

type State = { items: CartItem[]; mode: Mode; address: string; note: string; favorites: string[] };
type Action =
  | { type: 'add'; product: Product; size?: Size; milk?: Milk }
  | { type: 'qty'; key: string; by: 1 | -1 }
  | { type: 'clear' }
  | { type: 'mode'; mode: Mode }
  | { type: 'address'; address: string }
  | { type: 'note'; note: string }
  | { type: 'favorite'; id: string };

const initial: State = {
  items: [],
  mode: 'delivery',
  address: 'R. Prof. Pereira Couto, 27',
  note: '',
  favorites: [],
};

export function unitPrice(product: Product, size?: Size, milk?: Milk) {
  return product.price + (size ? SIZE_EXTRA[size] : 0) + (milk ? MILK_EXTRA[milk] : 0);
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add': {
      const key = [action.product.id, action.size, action.milk].filter(Boolean).join('-');
      const exists = state.items.some(i => i.key === key);
      return {
        ...state,
        items: exists
          ? state.items.map(i => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
          : [
              ...state.items,
              { key, product: action.product, size: action.size, milk: action.milk, qty: 1 },
            ],
      };
    }
    case 'qty':
      return {
        ...state,
        items: state.items
          .map(i => (i.key === action.key ? { ...i, qty: i.qty + action.by } : i))
          .filter(i => i.qty > 0),
      };
    case 'clear':
      return { ...state, items: [], note: '' };
    case 'mode':
      return { ...state, mode: action.mode };
    case 'address':
      return { ...state, address: action.address };
    case 'note':
      return { ...state, note: action.note };
    case 'favorite':
      return {
        ...state,
        favorites: state.favorites.includes(action.id)
          ? state.favorites.filter(id => id !== action.id)
          : [...state.favorites, action.id],
      };
  }
}

/** Promoção da home: a cada dois cappuccinos, o mais barato sai de graça. */
export function promoDiscount(items: CartItem[]) {
  const prices = items
    .filter(i => i.product.category === 'Cappuccino')
    .flatMap(i => Array(i.qty).fill(unitPrice(i.product, i.size, i.milk)) as number[])
    .sort((a, b) => a - b);
  return prices.slice(0, Math.floor(prices.length / 2)).reduce((sum, p) => sum + p, 0);
}

function useCartValue() {
  const [state, dispatch] = useReducer(reducer, initial);
  return useMemo(() => {
    const subtotal = state.items.reduce(
      (sum, i) => sum + unitPrice(i.product, i.size, i.milk) * i.qty,
      0,
    );
    const discount = promoDiscount(state.items);
    const fee = state.mode === 'delivery' ? DELIVERY_FEE_PROMO : 0;
    return {
      ...state,
      dispatch,
      count: state.items.reduce((sum, i) => sum + i.qty, 0),
      subtotal,
      discount,
      fee,
      fullFee: DELIVERY_FEE,
      total: subtotal - discount + fee,
    };
  }, [state]);
}

const CartContext = createContext<ReturnType<typeof useCartValue>>(null!);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }: { children: ReactNode }) {
  return <CartContext.Provider value={useCartValue()}>{children}</CartContext.Provider>;
}

export const findProduct = (id: string) => PRODUCTS.find(p => p.id === id)!;
