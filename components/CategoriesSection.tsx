"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CategoriesSection = () => {
  console.log("CategoriesSection component rendered");

  const categories = [
    {
      id: 1,
      name: 'Formal',
      description: 'Sophisticated scents for professional occasions',
      image: 'https://images.unsplash.com/photo-1592472387145-e57f6650b669?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'Professional',
      products: 24,
    },
    {
      id: 2,
      name: 'Occasional',
      description: 'Perfect fragrances for special moments',
      image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'Special Events',
      products: 18,
    },
    {
      id: 3,
      name: 'Premium',
      description: 'Exclusive luxury fragrances',
      image: 'https://images.unsplash.com/photo-1607701169481-de2c9e9e53a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'Limited Edition',
      products: 12,
    },
    {
      id: 4,
      name: 'Gift Sets',
      description: 'Beautiful collections for gifting',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'Perfect Gifts',
      products: 15,
    },
    {
      id: 5,
      name: 'For Men',
      description: 'Masculine and bold fragrances',
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'Masculine',
      products: 32,
    },
    {
      id: 6,
      name: 'For Women',
      description: 'Elegant and feminine scents',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'Feminine',
      products: 28,
    },
  ];

  const handleCategoryClick = (categoryName: string) => {
    console.log("Category clicked:", categoryName);
    // Here you could navigate to a category page or filter products
    const element = document.querySelector('#products');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="categories" className="py-20 bg-midnight">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-pearl mb-4">
            Our <span className="text-champagne">Collections</span>
          </h2>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Explore our carefully curated categories, each designed to complement 
            different aspects of your personality and lifestyle.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card 
                className="group bg-smoke/50 border-champagne/20 hover:border-champagne/50 transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={() => handleCategoryClick(category.name)}
              >
                <div className="relative overflow-hidden">
                  <motion.img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    whileHover={{ scale: 1.05 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
                  <Badge 
                    className="absolute top-4 left-4 bg-champagne/90 text-midnight font-semibold"
                  >
                    {category.badge}
                  </Badge>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-playfair text-2xl font-bold text-pearl mb-2">
                      {category.name}
                    </h3>
                    <p className="text-pearl/80 text-sm mb-2">
                      {category.description}
                    </p>
                    <p className="text-champagne text-sm font-semibold">
                      {category.products} Products
                    </p>
                  </div>
                </div>
                
                <CardContent className="p-0">
                  <motion.div
                    className="h-1 bg-gradient-to-r from-champagne to-gold-light"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                    viewport={{ once: true }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-pearl/70 text-lg mb-6">
            Can't decide? Let our fragrance experts help you find your perfect scent.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="luxury-button px-8 py-4 text-lg font-semibold rounded-lg"
          >
            Get Personal Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;