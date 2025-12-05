"use client";

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { AppDispatch } from '@/lib/store';
import { addToCart, openCart } from '@/lib/features/cartSlice';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { formatPrice } from '@/lib/utils/currency';
import { toast } from 'sonner';

const ProductsSection = () => {
  console.log("ProductsSection component rendered");

  const dispatch = useDispatch<AppDispatch>();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filters = ['All', 'Men', 'Women', 'Unisex', 'Premium', 'New'];

  const products = [
    {
      id: 1,
      name: 'Midnight Oud',
      category: 'Men',
      price: 299,
      originalPrice: 399,
      rating: 4.8,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      badge: 'Bestseller',
      description: 'A deep, mysterious fragrance with notes of oud and amber',
      isNew: false,
    },
    {
      id: 2,
      name: 'Rose Elegance',
      category: 'Women',
      price: 249,
      originalPrice: null,
      rating: 4.9,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      badge: 'Premium',
      description: 'Delicate rose petals with hints of jasmine and vanilla',
      isNew: true,
    },
    {
      id: 3,
      name: 'Urban Legend',
      category: 'Unisex',
      price: 199,
      originalPrice: null,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      badge: 'Limited',
      description: 'Modern citrus blend perfect for everyday wear',
      isNew: false,
    },
    {
      id: 4,
      name: 'Golden Saffron',
      category: 'Premium',
      price: 499,
      originalPrice: null,
      rating: 5.0,
      reviews: 67,
      image: 'https://images.unsplash.com/photo-1607701169481-de2c9e9e53a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      badge: 'Exclusive',
      description: 'Rare saffron with royal amber and precious woods',
      isNew: true,
    },
    {
      id: 5,
      name: 'Ocean Breeze',
      category: 'Men',
      price: 179,
      originalPrice: 229,
      rating: 4.6,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1592472387145-e57f6650b669?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      badge: 'Sale',
      description: 'Fresh aquatic scent with marine minerals',
      isNew: false,
    },
    {
      id: 6,
      name: 'Velvet Musk',
      category: 'Women',
      price: 329,
      originalPrice: null,
      rating: 4.8,
      reviews: 91,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      badge: 'New',
      description: 'Sensual musk with velvet florals and warm spices',
      isNew: true,
    },
  ];

  const filteredProducts = products.filter(product => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'New') return product.isNew;
    return product.category === selectedFilter;
  });

  const toggleFavorite = (productId: number) => {
    console.log("Toggling favorite for product:", productId);
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (product: any) => {
    console.log("Adding to cart:", product.name);
    
    const cartItem = {
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      image: product.image,
      size: '50ml', // Default size
      category: product.category,
    };
    
    dispatch(addToCart(cartItem));
    toast.success(`${product.name} added to cart!`);
    
    // Open cart briefly to show the item
    setTimeout(() => {
      dispatch(openCart());
    }, 500);
  };

  return (
    <section id="products" className="py-20 bg-smoke">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-pearl mb-4">
            Featured <span className="text-champagne">Products</span>
          </h2>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of premium fragrances, 
            each bottle containing the essence of luxury and sophistication.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? "default" : "outline"}
              onClick={() => {
                console.log("Filter selected:", filter);
                setSelectedFilter(filter);
              }}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                selectedFilter === filter
                  ? 'bg-champagne text-midnight hover:bg-gold-light'
                  : 'border-champagne/50 text-champagne hover:bg-champagne/10'
              }`}
            >
              {filter}
            </Button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group bg-midnight/80 border-champagne/20 hover:border-champagne/50 transition-all duration-300 overflow-hidden">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Badge */}
                    <Badge className={`absolute top-4 left-4 font-semibold ${
                      product.badge === 'Sale' ? 'bg-burgundy text-pearl' :
                      product.badge === 'New' ? 'bg-emerald-600 text-pearl' :
                      'bg-champagne text-midnight'
                    }`}>
                      {product.badge}
                    </Badge>

                    {/* Favorite Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-4 right-4 p-2 bg-midnight/80 rounded-full backdrop-blur-sm transition-all duration-300 hover:bg-champagne/20"
                    >
                      <Heart 
                        className={`w-5 h-5 transition-colors duration-300 ${
                          favorites.includes(product.id) 
                            ? 'text-burgundy fill-burgundy' 
                            : 'text-pearl'
                        }`} 
                      />
                    </motion.button>

                    {/* Quick Actions - Visible on Hover */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <Button
                        onClick={() => handleAddToCart(product)}
                        className="w-full luxury-button py-2 text-sm font-semibold flex items-center justify-center gap-2"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </Button>
                    </motion.div>
                  </div>

                  <CardContent className="p-6">
                    <div className="mb-3">
                      <h3 className="font-playfair text-xl font-bold text-pearl mb-1">
                        {product.name}
                      </h3>
                      <p className="text-pearl/70 text-sm">
                        {product.description}
                      </p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'text-champagne fill-champagne'
                                : 'text-pearl/30'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-pearl/70 text-sm">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2">
                      <span className="text-champagne text-xl font-bold">
                        {formatPrice(product.price * 83)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-pearl/50 text-sm line-through">
                          {formatPrice(product.originalPrice * 83)}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            variant="outline"
            className="border-champagne text-champagne hover:bg-champagne hover:text-midnight px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300"
          >
            Load More Products
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductsSection;