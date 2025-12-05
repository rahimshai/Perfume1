"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gift, Heart, Sparkles } from 'lucide-react';

const GiftSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  console.log("GiftSection component rendered");

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const giftSets = [
    {
      id: 1,
      name: 'Royal Collection',
      description: 'Three premium attars in an elegant wooden box',
      price: 599,
      originalPrice: 799,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      items: ['Golden Saffron 30ml', 'Royal Oud 30ml', 'Amber Nights 30ml'],
      badge: 'Limited Edition',
      savings: 200,
    },
    {
      id: 2,
      name: 'Romance Duo',
      description: 'Perfect pair for couples - His & Hers collection',
      price: 449,
      originalPrice: 598,
      image: 'https://images.unsplash.com/photo-1607701169481-de2c9e9e53a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      items: ['Midnight Oud 50ml', 'Rose Elegance 50ml', 'Luxury Gift Box'],
      badge: 'Perfect Gift',
      savings: 149,
    },
    {
      id: 3,
      name: 'Discovery Set',
      description: 'Explore our signature scents with travel-sized bottles',
      price: 199,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      items: ['6 x 15ml bottles', 'Fragrance guide', 'Travel pouch'],
      badge: 'Bestseller',
      savings: 0,
    },
  ];

  const occasions = [
    { name: 'Birthdays', icon: '🎂', color: 'from-pink-500 to-rose-500' },
    { name: 'Anniversaries', icon: '💕', color: 'from-red-500 to-pink-500' },
    { name: 'Weddings', icon: '💒', color: 'from-purple-500 to-pink-500' },
    { name: 'Graduations', icon: '🎓', color: 'from-blue-500 to-purple-500' },
    { name: 'Holidays', icon: '🎄', color: 'from-green-500 to-emerald-500' },
    { name: 'Valentine\'s', icon: '❤️', color: 'from-red-500 to-rose-500' },
  ];

  return (
    <section ref={sectionRef} id="gifts" className="py-20 bg-luxury-gradient relative overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 opacity-20"
      >
        <div className="absolute top-20 left-10 w-32 h-32 bg-champagne/10 rounded-full blur-xl" />
        <div className="absolute bottom-40 right-20 w-48 h-48 bg-burgundy/10 rounded-full blur-xl" />
        <div className="absolute top-60 right-40 w-24 h-24 bg-gold-light/10 rounded-full blur-xl" />
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-4"
          >
            <Gift className="w-16 h-16 text-champagne mx-auto" />
          </motion.div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-pearl mb-4">
            Perfect <span className="text-champagne">Gift Sets</span>
          </h2>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Carefully curated gift collections that tell a story of love, 
            appreciation, and unforgettable moments.
          </p>
        </motion.div>

        {/* Gift Sets Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {giftSets.map((giftSet, index) => (
            <motion.div
              key={giftSet.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="bg-midnight/80 border-champagne/20 hover:border-champagne/50 transition-all duration-500 overflow-hidden">
                <div className="relative overflow-hidden">
                  <motion.img
                    src={giftSet.image}
                    alt={giftSet.name}
                    className="w-full h-64 object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  
                  {/* Sparkle Animation */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute top-4 right-4"
                  >
                    <Sparkles className="w-6 h-6 text-champagne" />
                  </motion.div>

                  <Badge className="absolute top-4 left-4 bg-burgundy text-pearl font-semibold">
                    {giftSet.badge}
                  </Badge>

                  {giftSet.savings > 0 && (
                    <div className="absolute bottom-4 right-4 bg-champagne text-midnight px-3 py-1 rounded-full text-sm font-bold">
                      Save ${giftSet.savings}
                    </div>
                  )}
                </div>

                <CardContent className="p-6">
                  <h3 className="font-playfair text-2xl font-bold text-pearl mb-2">
                    {giftSet.name}
                  </h3>
                  <p className="text-pearl/70 text-sm mb-4">
                    {giftSet.description}
                  </p>

                  {/* Items List */}
                  <div className="mb-4">
                    <h4 className="text-champagne font-semibold mb-2">Includes:</h4>
                    <ul className="space-y-1">
                      {giftSet.items.map((item, idx) => (
                        <li key={idx} className="text-pearl/80 text-sm flex items-center">
                          <div className="w-1.5 h-1.5 bg-champagne rounded-full mr-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-champagne text-2xl font-bold">
                        ${giftSet.price}
                      </span>
                      {giftSet.originalPrice && (
                        <span className="text-pearl/50 text-lg line-through">
                          ${giftSet.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <Button className="w-full luxury-button py-3 font-semibold">
                    Choose This Gift
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Occasions Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-pearl mb-8">
            Perfect for Every <span className="text-champagne">Occasion</span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {occasions.map((occasion, index) => (
              <motion.div
                key={occasion.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group cursor-pointer"
              >
                <div className="bg-smoke/50 rounded-2xl p-6 border border-champagne/20 hover:border-champagne/50 transition-all duration-300">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {occasion.icon}
                  </div>
                  <h4 className="text-pearl font-medium text-sm">
                    {occasion.name}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom Gift Service */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-smoke/30 rounded-2xl p-8 border border-champagne/30"
          >
            <Heart className="w-12 h-12 text-champagne mx-auto mb-4" />
            <h3 className="font-playfair text-xl font-bold text-pearl mb-3">
              Need Something Special?
            </h3>
            <p className="text-pearl/70 mb-6 max-w-md mx-auto">
              Let us create a custom gift set tailored to your loved one's preferences. 
              Our experts will help you craft the perfect fragrance story.
            </p>
            <Button
              variant="outline"
              className="border-champagne text-champagne hover:bg-champagne hover:text-midnight px-8 py-3 font-semibold rounded-lg transition-all duration-300"
            >
              Create Custom Gift
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default GiftSection;