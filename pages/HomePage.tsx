"use client";

import React from 'react';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import ProductsSection from '@/components/ProductsSection';
import GiftSection from '@/components/GiftSection';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';

const HomePage: React.FC = () => {
  console.log('HomePage component rendered');

  return (
    <div className="attar-theme">
      <Navigation />
      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <GiftSection />
      <AboutSection />
      <Footer />
      <Cart />
    </div>
  );
};

export default HomePage;