"use client";

import Providers from '@/components/Providers';
import HomePage from '@/pages/HomePage';

export default function Home() {
  console.log('Main App component rendered');

  return (
    <Providers>
      <HomePage />
    </Providers>
  );
}
