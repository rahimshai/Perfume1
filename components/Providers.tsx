"use client";

import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from '@/lib/store';
import { getCurrentUser } from '@/lib/features/authSlice';
import { loadFromLocalStorage } from '@/lib/features/cartSlice';
import axios from 'axios';

interface ProvidersProps {
  children: React.ReactNode;
}

// Set up axios defaults
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
axios.defaults.baseURL = API_URL;

// Set auth header if token exists
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('token');
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
}

const InitializeApp = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    console.log('Initializing app...');
    
    // Load cart from localStorage
    store.dispatch(loadFromLocalStorage());
    
    // Check if user is logged in and get current user data
    const token = localStorage.getItem('token');
    if (token) {
      store.dispatch(getCurrentUser());
    }
  }, []);

  return <>{children}</>;
};

const Providers: React.FC<ProvidersProps> = ({ children }) => {
  const [isClient, setIsClient] = useState(false);

  console.log('Providers component rendered');

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <Provider store={store}>
        <InitializeApp>
          {children}
        </InitializeApp>
      </Provider>
    );
  }

  return (
    <Provider store={store}>
      <BrowserRouter>
        <InitializeApp>
          {children}
        </InitializeApp>
      </BrowserRouter>
    </Provider>
  );
};

export default Providers;