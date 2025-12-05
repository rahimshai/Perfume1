import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface ShippingAddress {
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface OrderItem {
  product: string;
  name: string;
  image: string;
  quantity: number;
  price: number;
}

export interface Order {
  _id: string;
  orderNumber: string;
  user: string;
  products: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  paymentDetails: {
    razorpayPaymentId?: string;
    razorpayOrderId?: string;
    transactionId?: string;
  };
  shippingAddress: ShippingAddress;
  timeline: Array<{
    status: string;
    message: string;
    timestamp: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  isLoading: boolean;
  isProcessing: boolean;
  error: string | null;
  checkoutData: {
    shippingAddress: Partial<ShippingAddress>;
    paymentMethod: string;
  };
}

const initialState: OrderState = {
  orders: [],
  currentOrder: null,
  isLoading: false,
  isProcessing: false,
  error: null,
  checkoutData: {
    shippingAddress: {},
    paymentMethod: 'razorpay',
  },
};

// Create Razorpay order
export const createRazorpayOrder = createAsyncThunk(
  'orders/createRazorpayOrder',
  async (orderData: {
    amount: number;
    currency: string;
    items: OrderItem[];
    shippingAddress: ShippingAddress;
  }, { rejectWithValue, getState }) => {
    try {
      console.log('Creating Razorpay order:', orderData);
      
      const state = getState() as any;
      const token = state.auth.token;
      
      const response = await axios.post(
        `${API_URL}/orders/create-razorpay-order`,
        orderData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('Razorpay order created:', response.data.data);
      return response.data.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to create order';
      console.error('Create Razorpay order error:', message);
      return rejectWithValue(message);
    }
  }
);

// Verify payment and create order
export const verifyPaymentAndCreateOrder = createAsyncThunk(
  'orders/verifyPaymentAndCreateOrder',
  async (paymentData: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
    orderDetails: {
      items: OrderItem[];
      shippingAddress: ShippingAddress;
      subtotal: number;
      tax: number;
      shipping: number;
      total: number;
    };
  }, { rejectWithValue, getState }) => {
    try {
      console.log('Verifying payment and creating order:', paymentData);
      
      const state = getState() as any;
      const token = state.auth.token;
      
      const response = await axios.post(
        `${API_URL}/orders/verify-payment`,
        paymentData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('Payment verified and order created:', response.data.data);
      return response.data.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to verify payment';
      console.error('Verify payment error:', message);
      return rejectWithValue(message);
    }
  }
);

// Fetch user orders
export const fetchUserOrders = createAsyncThunk(
  'orders/fetchUserOrders',
  async (_, { rejectWithValue, getState }) => {
    try {
      console.log('Fetching user orders...');
      
      const state = getState() as any;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${API_URL}/orders/my-orders`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('User orders fetched:', response.data.data.orders.length);
      return response.data.data.orders;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch orders';
      console.error('Fetch orders error:', message);
      return rejectWithValue(message);
    }
  }
);

// Fetch order by ID
export const fetchOrderById = createAsyncThunk(
  'orders/fetchOrderById',
  async (orderId: string, { rejectWithValue, getState }) => {
    try {
      console.log('Fetching order:', orderId);
      
      const state = getState() as any;
      const token = state.auth.token;
      
      const response = await axios.get(
        `${API_URL}/orders/${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('Order fetched:', response.data.data.order.orderNumber);
      return response.data.data.order;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch order';
      console.error('Fetch order error:', message);
      return rejectWithValue(message);
    }
  }
);

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setShippingAddress: (state, action: PayloadAction<Partial<ShippingAddress>>) => {
      state.checkoutData.shippingAddress = { ...state.checkoutData.shippingAddress, ...action.payload };
    },
    
    setPaymentMethod: (state, action: PayloadAction<string>) => {
      state.checkoutData.paymentMethod = action.payload;
    },
    
    clearCheckoutData: (state) => {
      state.checkoutData = {
        shippingAddress: {},
        paymentMethod: 'razorpay',
      };
    },
    
    clearError: (state) => {
      state.error = null;
    },
    
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Razorpay order
      .addCase(createRazorpayOrder.pending, (state) => {
        state.isProcessing = true;
        state.error = null;
      })
      .addCase(createRazorpayOrder.fulfilled, (state, action) => {
        state.isProcessing = false;
        state.error = null;
      })
      .addCase(createRazorpayOrder.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.payload as string;
      })
      
      // Verify payment and create order
      .addCase(verifyPaymentAndCreateOrder.pending, (state) => {
        state.isProcessing = true;
        state.error = null;
      })
      .addCase(verifyPaymentAndCreateOrder.fulfilled, (state, action) => {
        state.isProcessing = false;
        state.currentOrder = action.payload;
        state.orders.unshift(action.payload);
        state.error = null;
      })
      .addCase(verifyPaymentAndCreateOrder.rejected, (state, action) => {
        state.isProcessing = false;
        state.error = action.payload as string;
      })
      
      // Fetch user orders
      .addCase(fetchUserOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
        state.error = null;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // Fetch order by ID
      .addCase(fetchOrderById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentOrder = action.payload;
        state.error = null;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setShippingAddress,
  setPaymentMethod,
  clearCheckoutData,
  clearError,
  clearCurrentOrder,
} = orderSlice.actions;

export default orderSlice.reducer;