"use client";

import React from 'react';
import Providers from '@/components/Providers';
import CheckoutPage from '@/pages/CheckoutPage';

export default function Checkout() {
  console.log('Checkout page rendered');

  return (
    <Providers>
      <CheckoutPage />
    </Providers>
  );
}