"use client";

import React from 'react';
import { motion } from 'framer-motion';
import GiftSection from '@/components/GiftSection';

const GiftSetsPage: React.FC = () => {
  console.log('GiftSetsPage component rendered');

  return (
    <div className="min-h-screen bg-luxury-gradient pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-pearl mb-6">
            Luxury Gift Sets
          </h1>
          <p className="text-pearl/70 text-lg max-w-3xl mx-auto">
            Discover our exquisite collection of premium gift sets, perfect for special occasions
            and the ones you love. Each set is carefully curated to create an unforgettable experience.
          </p>
        </motion.div>

        {/* Gift Section Component */}
        <GiftSection />
      </div>
    </div>
  );
};

export default GiftSetsPage;