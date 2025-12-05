"use client";

import React from 'react';
import Providers from '@/components/Providers';
import OrderSuccessPage from '@/pages/OrderSuccessPage';

export default function OrderSuccess() {
  console.log('Order success page rendered');

  return (
    <Providers>
      <OrderSuccessPage />
    </Providers>
  );
}