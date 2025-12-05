"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import { 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  closeCart 
} from '@/lib/features/cartSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  X, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Trash2, 
  ArrowRight,
  ShoppingCart
} from 'lucide-react';
import { formatPrice } from '@/lib/utils/currency';

const Cart: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { items, total, itemCount, isOpen } = useSelector((state: RootState) => state.cart);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  console.log('Cart component rendered', { itemCount, total, isOpen });

  const handleClose = () => {
    dispatch(closeCart());
  };

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id: string) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      handleClose();
      router.push('/login?redirect=/checkout');
      return;
    }
    
    handleClose();
    router.push('/checkout');
  };

  // Convert prices to INR
  const subtotalINR = Math.round(total * 83);
  const estimatedTax = Math.round(subtotalINR * 0.18); // 18% GST
  const shipping = subtotalINR > 2000 ? 0 : 100; // Free shipping above ₹2000
  const totalINR = subtotalINR + estimatedTax + shipping;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={handleClose}
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute right-0 top-0 h-full w-full max-w-md bg-smoke/95 backdrop-blur-md border-l border-champagne/20"
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="h-full glass-morphism border-none rounded-none flex flex-col">
            {/* Header */}
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-pearl font-playfair flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Shopping Cart
                {itemCount > 0 && (
                  <Badge className="bg-champagne text-midnight ml-2">
                    {itemCount}
                  </Badge>
                )}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="text-pearl hover:text-champagne"
              >
                <X className="h-5 w-5" />
              </Button>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-6 pt-0">
              {items.length === 0 ? (
                // Empty Cart
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <ShoppingCart className="h-16 w-16 text-pearl/30 mb-4" />
                  <h3 className="text-pearl text-lg font-semibold mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-pearl/70 mb-6">
                    Add some beautiful fragrances to get started
                  </p>
                  <Button 
                    onClick={handleClose}
                    className="luxury-button"
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div className="flex-1 overflow-y-auto space-y-4">
                    <AnimatePresence>
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          className="bg-midnight/30 rounded-lg p-4 border border-champagne/10"
                        >
                          <div className="flex items-start space-x-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            
                            <div className="flex-1">
                              <h4 className="text-pearl font-medium text-sm line-clamp-2 mb-1">
                                {item.name}
                              </h4>
                              <p className="text-pearl/70 text-xs mb-2">
                                Size: {item.size}
                              </p>
                              
                              <div className="flex items-center justify-between">
                                {/* Quantity Controls */}
                                <div className="flex items-center space-x-2">
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-7 w-7 border-champagne/30 text-pearl hover:bg-champagne/10"
                                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                  >
                                    <Minus className="h-3 w-3" />
                                  </Button>
                                  <span className="text-pearl font-semibold min-w-[1.5rem] text-center">
                                    {item.quantity}
                                  </span>
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-7 w-7 border-champagne/30 text-pearl hover:bg-champagne/10"
                                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                  >
                                    <Plus className="h-3 w-3" />
                                  </Button>
                                </div>
                                
                                {/* Price and Remove */}
                                <div className="flex items-center space-x-2">
                                  <span className="text-champagne font-semibold text-sm">
                                    {formatPrice(Math.round(item.price * item.quantity * 83))}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7 text-pearl/70 hover:text-red-400"
                                    onClick={() => handleRemoveItem(item.id)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 space-y-4">
                    <Separator className="bg-champagne/20" />
                    
                    {/* Price Summary */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-pearl/70 text-sm">
                        <span>Subtotal</span>
                        <span>{formatPrice(subtotalINR)}</span>
                      </div>
                      <div className="flex justify-between text-pearl/70 text-sm">
                        <span>GST (18%)</span>
                        <span>{formatPrice(estimatedTax)}</span>
                      </div>
                      <div className="flex justify-between text-pearl/70 text-sm">
                        <span>Shipping</span>
                        <span>
                          {shipping === 0 ? (
                            <span className="text-green-400">FREE</span>
                          ) : (
                            formatPrice(shipping)
                          )}
                        </span>
                      </div>
                      
                      <Separator className="bg-champagne/20" />
                      
                      <div className="flex justify-between text-pearl text-base font-semibold">
                        <span>Total</span>
                        <span className="text-champagne">{formatPrice(totalINR)}</span>
                      </div>
                    </div>

                    {/* Free shipping message */}
                    {shipping === 0 && (
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                        <p className="text-green-400 text-xs text-center">
                          🎉 You qualified for free shipping!
                        </p>
                      </div>
                    )}
                    
                    {/* Actions */}
                    <div className="space-y-2">
                      <Button 
                        onClick={handleCheckout}
                        className="w-full luxury-button"
                      >
                        Proceed to Checkout
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                      
                      <Button 
                        variant="outline"
                        onClick={handleClearCart}
                        className="w-full border-champagne/30 text-pearl hover:bg-champagne/10"
                      >
                        Clear Cart
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Cart;