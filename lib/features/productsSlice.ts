import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: Array<{ url: string; alt: string }>;
  stock: number;
  size: string;
  brand: string;
  fragrance: {
    topNotes: string[];
    middleNotes: string[];
    baseNotes: string[];
    sillage: string;
    longevity: string;
  };
  rating: {
    average: number;
    count: number;
  };
  reviews: Array<{
    user: { name: string; avatar: string };
    rating: number;
    comment: string;
    createdAt: string;
  }>;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  isNew: boolean;
  badge?: string;
  slug: string;
  isInWishlist?: boolean;
  createdAt: string;
}

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  featured?: boolean;
  isNew?: boolean;
}

interface ProductsState {
  products: Product[];
  featuredProducts: Product[];
  currentProduct: Product | null;
  categories: Array<{ _id: string; count: number }>;
  filters: ProductFilters;
  pagination: {
    currentPage: number;
    totalPages: number;
    totalProducts: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  products: [],
  featuredProducts: [],
  currentProduct: null,
  categories: [],
  filters: {
    category: 'All',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    page: 1,
    limit: 12
  },
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    hasNextPage: false,
    hasPrevPage: false
  },
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (filters: ProductFilters = {}, { rejectWithValue }) => {
    try {
      console.log('Fetching products with filters:', filters);
      
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });
      
      const response = await axios.get(`${API_URL}/products?${params}`);
      
      console.log('Products fetched:', response.data.data.products.length);
      return response.data.data;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch products';
      console.error('Fetch products error:', message);
      return rejectWithValue(message);
    }
  }
);

export const fetchFeaturedProducts = createAsyncThunk(
  'products/fetchFeaturedProducts',
  async (limit: number = 8, { rejectWithValue }) => {
    try {
      console.log('Fetching featured products...');
      
      const response = await axios.get(`${API_URL}/products/featured?limit=${limit}`);
      
      console.log('Featured products fetched:', response.data.data.products.length);
      return response.data.data.products;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch featured products';
      console.error('Fetch featured products error:', message);
      return rejectWithValue(message);
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId: string, { rejectWithValue }) => {
    try {
      console.log('Fetching product:', productId);
      
      const response = await axios.get(`${API_URL}/products/${productId}`);
      
      console.log('Product fetched:', response.data.data.product.name);
      return response.data.data.product;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch product';
      console.error('Fetch product error:', message);
      return rejectWithValue(message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      console.log('Fetching categories...');
      
      const response = await axios.get(`${API_URL}/products/categories`);
      
      console.log('Categories fetched:', response.data.data.categories.length);
      return response.data.data.categories;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to fetch categories';
      console.error('Fetch categories error:', message);
      return rejectWithValue(message);
    }
  }
);

export const addProductReview = createAsyncThunk(
  'products/addReview',
  async (
    { productId, rating, comment }: { productId: string; rating: number; comment?: string },
    { rejectWithValue, getState }
  ) => {
    try {
      console.log('Adding review:', { productId, rating });
      
      const state = getState() as any;
      const token = state.auth.token;
      
      const response = await axios.post(
        `${API_URL}/products/${productId}/reviews`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      console.log('Review added successfully');
      return response.data.data.product;
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to add review';
      console.error('Add review error:', message);
      return rejectWithValue(message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
      console.log('Filters updated:', state.filters);
    },
    
    clearFilters: (state) => {
      state.filters = {
        category: 'All',
        sortBy: 'createdAt',
        sortOrder: 'desc',
        page: 1,
        limit: 12
      };
      console.log('Filters cleared');
    },
    
    clearError: (state) => {
      state.error = null;
    },
    
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.products;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // Fetch featured products
      .addCase(fetchFeaturedProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.featuredProducts = action.payload;
        state.error = null;
      })
      .addCase(fetchFeaturedProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // Fetch product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload;
        state.error = null;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // Fetch categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      
      // Add review
      .addCase(addProductReview.fulfilled, (state, action) => {
        state.currentProduct = action.payload;
        // Update the product in the products array if it exists
        const productIndex = state.products.findIndex(p => p._id === action.payload._id);
        if (productIndex !== -1) {
          state.products[productIndex] = action.payload;
        }
      });
  },
});

export const { setFilters, clearFilters, clearError, clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;