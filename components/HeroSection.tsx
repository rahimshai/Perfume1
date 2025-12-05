"use client";

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const mistRef = useRef<HTMLDivElement>(null);

  console.log("HeroSection component rendered");

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (mistRef.current) {
        const rect = mistRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        mistRef.current.style.background = `
          radial-gradient(circle at ${x}% ${y}%, rgba(212, 175, 55, 0.15) 0%, transparent 50%),
          radial-gradient(circle at ${x + 20}% ${y + 20}%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
          radial-gradient(circle at ${x - 20}% ${y - 20}%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)
        `;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToCategories = () => {
    console.log("Scrolling to categories");
    const element = document.querySelector('#categories');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-gradient">
      {/* Animated Mist Background */}
      <div
        ref={mistRef}
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 60% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)
          `,
          animation: 'mist 10s ease-in-out infinite',
        }}
      />

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-champagne/30 rounded-full"
          initial={{
            x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1200,
            y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 800,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-bold text-pearl mb-6 leading-tight"
        >
          <span className="text-champagne">Luxury</span> Fragrances
          <br />
          <span className="text-transparent bg-clip-text bg-gold-gradient">
            Redefined
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-pearl/80 text-lg sm:text-xl lg:text-2xl mb-8 font-light max-w-2xl mx-auto leading-relaxed"
        >
          Discover our exclusive collection of premium perfumes and traditional attars. 
          Each scent tells a story of elegance, sophistication, and timeless beauty.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Button
            onClick={scrollToCategories}
            className="luxury-button px-8 py-6 text-lg font-semibold rounded-lg min-w-[200px]"
          >
            Explore Collection
          </Button>
          <Button
            variant="outline"
            className="border-champagne text-champagne hover:bg-champagne hover:text-midnight px-8 py-6 text-lg font-semibold rounded-lg min-w-[200px] transition-all duration-300"
          >
            Watch Story
          </Button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col items-center cursor-pointer"
          onClick={scrollToCategories}
        >
          <span className="text-pearl/60 text-sm mb-2 font-light">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="p-2 border border-champagne/50 rounded-full hover:border-champagne transition-colors duration-300"
          >
            <ChevronDown className="w-5 h-5 text-champagne" />
          </motion.div>
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-midnight to-transparent z-5" />
    </section>
  );
};

export default HeroSection;