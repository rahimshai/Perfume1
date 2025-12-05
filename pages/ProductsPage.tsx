"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import { fetchProducts, setFilters } from '@/lib/features/productsSlice';
import { addToCart } from '@/lib/features/cartSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, Heart, Filter } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  
  const { products, isLoading, filters, pagination } = useSelector((state: RootState) => state.products);
  const [selectedSort, setSelectedSort] = useState('createdAt');

  console.log('ProductsPage rendered', { category, productsCount: products.length });

  useEffect(() => {
    const newFilters = {
      category: category || 'All',
      search: searchParams.get('search') || '',
      sortBy: selectedSort,
      page: 1
    };
    
    dispatch(setFilters(newFilters));
    dispatch(fetchProducts(newFilters));
  }, [dispatch, category, searchParams, selectedSort]);

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0]?.url || '',
      size: product.size,
      category: product.category
    }));
    console.log('Added to cart:', product.name);
  };

  const categories = ['All', 'Men', 'Women', 'Unisex', 'Premium', 'Gift Sets'];

  return (
    <div className="min-h-screen bg-luxury-gradient pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-pearl mb-4">
            {category ? `${category} Collection` : 'All Products'}
          </h1>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Discover our exquisite collection of premium fragrances
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filters.category === cat ? "default" : "outline"}
              className={`luxury-button ${filters.category === cat ? 'bg-champagne text-midnight' : 'border-champagne/30 text-pearl hover:bg-champagne/10'}`}
              onClick={() => {
                const newFilters = { ...filters, category: cat, page: 1 };
                dispatch(setFilters(newFilters));
                dispatch(fetchProducts(newFilters));
              }}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex justify-end mb-8">
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
            className="bg-smoke/80 border border-champagne/30 text-pearl rounded-lg px-4 py-2 focus:outline-none focus:border-champagne"
          >
            <option value="createdAt">Newest First</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="-rating.average">Highest Rated</option>
          </select>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-smoke/50 h-80 rounded-lg mb-4"></div>
                <div className="bg-smoke/50 h-4 rounded mb-2"></div>
                <div className="bg-smoke/50 h-4 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="glass-morphism border-champagne/20 overflow-hidden hover:border-champagne/50 transition-all duration-300 group-hover:scale-105">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={product.images[0]?.url}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {product.badge && (
                      <Badge className="absolute top-4 left-4 bg-champagne text-midnight">
                        {product.badge}
                      </Badge>
                    )}
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-4 right-4 text-pearl hover:text-champagne bg-smoke/50 hover:bg-champagne/20"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="font-playfair text-xl font-semibold text-pearl mb-2 group-hover:text-champagne transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-pearl/70 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center mb-4">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < Math.floor(product.rating.average) ? 'text-gold-light fill-current' : 'text-gray-400'}`}
                          />
                        ))}
                      </div>
                      <span className="text-pearl/70 text-sm ml-2">({product.rating.count})</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-champagne text-lg">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-pearl/50 line-through text-sm">${product.originalPrice}</span>
                        )}
                      </div>
                      <Button
                        size="sm"
                        className="luxury-button"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {products.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-pearl/70 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;