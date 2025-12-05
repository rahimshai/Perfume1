"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import { fetchProductById, clearCurrentProduct } from '@/lib/features/productsSlice';
import { addToCart } from '@/lib/features/cartSlice';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, ShoppingCart, Heart, ArrowLeft, Minus, Plus } from 'lucide-react';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const { currentProduct: product, isLoading } = useSelector((state: RootState) => state.products);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  console.log('ProductDetailPage rendered', { id, product: product?.name });

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
    
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart({
        id: product._id,
        name: product.name,
        price: product.price,
        image: product.images[0]?.url || '',
        size: product.size,
        category: product.category
      }));
    }
    console.log('Added to cart:', { product: product.name, quantity });
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, Math.min(10, quantity + delta)));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-luxury-gradient pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-champagne"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-luxury-gradient pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-pearl mb-4">Product not found</h2>
          <Button onClick={() => navigate('/products')} className="luxury-button">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-gradient pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="text-pearl hover:text-champagne mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square overflow-hidden rounded-lg glass-morphism">
              <img
                src={product.images[selectedImageIndex]?.url || product.images[0]?.url}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="flex space-x-4 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImageIndex === index ? 'border-champagne' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              {product.badge && (
                <Badge className="bg-champagne text-midnight mb-4">
                  {product.badge}
                </Badge>
              )}
              <h1 className="font-playfair text-3xl md:text-4xl font-bold text-pearl mb-2">
                {product.name}
              </h1>
              <p className="text-pearl/70 text-lg">
                {product.description}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${i < Math.floor(product.rating.average) ? 'text-gold-light fill-current' : 'text-gray-400'}`}
                  />
                ))}
              </div>
              <span className="text-pearl">
                {product.rating.average} ({product.rating.count} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="font-bold text-champagne text-3xl">${product.price}</span>
              {product.originalPrice && (
                <span className="text-pearl/50 line-through text-xl">${product.originalPrice}</span>
              )}
            </div>

            {/* Size */}
            <div>
              <span className="text-pearl font-semibold">Size: {product.size}</span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <span className="text-pearl font-semibold">Quantity:</span>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  className="h-10 w-10 border-champagne/30 text-pearl hover:bg-champagne/10"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-pearl font-semibold text-lg min-w-[2rem] text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  className="h-10 w-10 border-champagne/30 text-pearl hover:bg-champagne/10"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4">
              <Button
                onClick={handleAddToCart}
                className="luxury-button flex-1"
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-champagne/30 text-pearl hover:bg-champagne/10"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Stock Status */}
            <div className="text-sm">
              {product.stock > 0 ? (
                <span className="text-green-400">{product.stock} in stock</span>
              ) : (
                <span className="text-red-400">Out of stock</span>
              )}
            </div>

            {/* Fragrance Notes */}
            {product.fragrance && (
              <Card className="glass-morphism border-champagne/20">
                <CardContent className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-pearl mb-4">
                    Fragrance Notes
                  </h3>
                  <div className="space-y-3">
                    {product.fragrance.topNotes && product.fragrance.topNotes.length > 0 && (
                      <div>
                        <span className="font-semibold text-champagne">Top Notes: </span>
                        <span className="text-pearl/70">{product.fragrance.topNotes.join(', ')}</span>
                      </div>
                    )}
                    {product.fragrance.middleNotes && product.fragrance.middleNotes.length > 0 && (
                      <div>
                        <span className="font-semibold text-champagne">Middle Notes: </span>
                        <span className="text-pearl/70">{product.fragrance.middleNotes.join(', ')}</span>
                      </div>
                    )}
                    {product.fragrance.baseNotes && product.fragrance.baseNotes.length > 0 && (
                      <div>
                        <span className="font-semibold text-champagne">Base Notes: </span>
                        <span className="text-pearl/70">{product.fragrance.baseNotes.join(', ')}</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 flex space-x-6">
                    {product.fragrance.sillage && (
                      <div>
                        <span className="font-semibold text-champagne">Sillage: </span>
                        <span className="text-pearl/70">{product.fragrance.sillage}</span>
                      </div>
                    )}
                    {product.fragrance.longevity && (
                      <div>
                        <span className="font-semibold text-champagne">Longevity: </span>
                        <span className="text-pearl/70">{product.fragrance.longevity}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;