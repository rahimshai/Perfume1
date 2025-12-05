"use client";

import React from 'react';
import CategoriesSection from '@/components/CategoriesSection';

const CategoriesPage: React.FC = () => {
  console.log('CategoriesPage component rendered');

  return (
    <div className="pt-20">
      <CategoriesSection />
    </div>
  );
};

export default CategoriesPage;