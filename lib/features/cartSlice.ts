import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size: string;
  category: string;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  isOpen: boolean;
}

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
  isOpen: false,
};

// Load cart from localStorage
if (typeof window !== 'undefined') {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    try {
      const parsedCart = JSON.parse(savedCart);
      initialState.items = parsedCart.items || [];
      initialState.total = parsedCart.total || 0;
      initialState.itemCount = parsedCart.itemCount || 0;
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
    }
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      
      cartSlice.caseReducers.calculateTotals(state);
      cartSlice.caseReducers.saveToLocalStorage(state);
      
      console.log('Item added to cart:', action.payload.name);
    },
    
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      
      cartSlice.caseReducers.calculateTotals(state);
      cartSlice.caseReducers.saveToLocalStorage(state);
      
      console.log('Item removed from cart:', action.payload);
    },
    
    updateQuantity: (state, action: PayloadAction<{ id: string; quantity: number }>) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(item => item.id !== id);
        } else {
          item.quantity = quantity;
        }
        
        cartSlice.caseReducers.calculateTotals(state);
        cartSlice.caseReducers.saveToLocalStorage(state);
        
        console.log('Cart quantity updated:', { id, quantity });
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
      
      cartSlice.caseReducers.saveToLocalStorage(state);
      
      console.log('Cart cleared');
    },
    
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    
    openCart: (state) => {
      state.isOpen = true;
    },
    
    closeCart: (state) => {
      state.isOpen = false;
    },
    
    calculateTotals: (state) => {
      state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.total = state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    saveToLocalStorage: (state) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('cart', JSON.stringify({
          items: state.items,
          total: state.total,
          itemCount: state.itemCount
        }));
      }
    },
    
    loadFromLocalStorage: (state) => {
      if (typeof window !== 'undefined') {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          try {
            const parsedCart = JSON.parse(savedCart);
            state.items = parsedCart.items || [];
            state.total = parsedCart.total || 0;
            state.itemCount = parsedCart.itemCount || 0;
          } catch (error) {
            console.error('Error loading cart from localStorage:', error);
          }
        }
      }
    }
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  openCart,
  closeCart,
  calculateTotals,
  loadFromLocalStorage
} = cartSlice.actions;

export default cartSlice.reducer;