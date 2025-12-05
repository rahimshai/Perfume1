"use client";

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import { fetchOrderById } from '@/lib/features/orderSlice';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, 
  Download, 
  Package, 
  Truck, 
  MapPin,
  Calendar,
  CreditCard,
  ArrowRight,
  Home
} from 'lucide-react';
import { formatPrice } from '@/lib/utils/currency';
import { downloadInvoice } from '@/lib/utils/invoice';
import { toast } from 'sonner';

const OrderSuccessPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useDispatch<AppDispatch>();
  
  const orderId = searchParams.get('orderId');
  const { currentOrder: order, isLoading } = useSelector((state: RootState) => state.orders);
  
  const [confettiShown, setConfettiShown] = useState(false);

  console.log('OrderSuccessPage rendered', { orderId, orderNumber: order?.orderNumber });

  useEffect(() => {
    if (!orderId) {
      router.push('/');
      return;
    }

    dispatch(fetchOrderById(orderId));
  }, [dispatch, orderId, router]);

  useEffect(() => {
    if (order && !confettiShown) {
      // Trigger confetti animation
      setConfettiShown(true);
      
      // Show success toast
      toast.success(`Order ${order.orderNumber} placed successfully!`);
    }
  }, [order, confettiShown]);

  const handleDownloadInvoice = () => {
    if (!order) return;
    
    try {
      downloadInvoice(order);
      toast.success('Invoice downloaded successfully!');
    } catch (error) {
      console.error('Invoice download error:', error);
      toast.error('Failed to download invoice');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'processing': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'shipped': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'delivered': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      default: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    }
  };

  const getEstimatedDelivery = () => {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 5); // 5 days from now
    return deliveryDate.toLocaleDateString('en-IN', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-luxury-gradient flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-champagne"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-luxury-gradient flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-pearl mb-4">Order not found</h2>
          <Button onClick={() => router.push('/')} className="luxury-button">
            <Home className="h-4 w-4 mr-2" />
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-gradient">
      <Navigation />
      
      {/* Confetti Effect */}
      {confettiShown && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-champagne rounded-full"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: -10,
                  opacity: 1,
                  rotate: 0,
                }}
                animate={{
                  y: window.innerHeight + 10,
                  opacity: 0,
                  rotate: 360,
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: Math.random() * 2,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        </div>
      )}
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
          </motion.div>
          
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-pearl mb-2">
            Order Confirmed!
          </h1>
          <p className="text-pearl/70 text-lg">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="glass-morphism border-champagne/20">
                <CardHeader>
                  <CardTitle className="text-pearl font-playfair flex items-center justify-between">
                    <span>Order Details</span>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Package className="h-5 w-5 text-champagne" />
                      <div>
                        <p className="text-pearl/70 text-sm">Order Number</p>
                        <p className="text-pearl font-semibold">{order.orderNumber}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-champagne" />
                      <div>
                        <p className="text-pearl/70 text-sm">Order Date</p>
                        <p className="text-pearl font-semibold">
                          {new Date(order.createdAt).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5 text-champagne" />
                      <div>
                        <p className="text-pearl/70 text-sm">Payment Method</p>
                        <p className="text-pearl font-semibold">
                          {order.paymentMethod.charAt(0).toUpperCase() + order.paymentMethod.slice(1)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Truck className="h-5 w-5 text-champagne" />
                      <div>
                        <p className="text-pearl/70 text-sm">Estimated Delivery</p>
                        <p className="text-pearl font-semibold">{getEstimatedDelivery()}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <Button onClick={handleDownloadInvoice} className="luxury-button flex-1">
                      <Download className="h-4 w-4 mr-2" />
                      Download Invoice
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => router.push('/profile/orders')}
                      className="border-champagne/30 text-pearl hover:bg-champagne/10"
                    >
                      View All Orders
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="glass-morphism border-champagne/20">
                <CardHeader>
                  <CardTitle className="text-pearl font-playfair flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-pearl">
                    <p className="font-semibold">{order.shippingAddress.name}</p>
                    <p className="text-pearl/70">{order.shippingAddress.street}</p>
                    <p className="text-pearl/70">
                      {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}
                    </p>
                    <p className="text-pearl/70">{order.shippingAddress.country}</p>
                    {order.shippingAddress.phone && (
                      <p className="text-pearl/70 mt-2">Phone: {order.shippingAddress.phone}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Order Items */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="glass-morphism border-champagne/20">
                <CardHeader>
                  <CardTitle className="text-pearl font-playfair">Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {order.products.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 rounded-lg bg-smoke/30">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="text-pearl font-medium">{item.name}</h4>
                          <p className="text-pearl/70 text-sm">
                            Quantity: {item.quantity} × {formatPrice(item.price)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-champagne font-semibold">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="sticky top-24"
            >
              <Card className="glass-morphism border-champagne/20">
                <CardHeader>
                  <CardTitle className="text-pearl font-playfair">Payment Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-pearl/70">
                      <span>Subtotal</span>
                      <span>{formatPrice(order.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-pearl/70">
                      <span>GST</span>
                      <span>{formatPrice(order.tax)}</span>
                    </div>
                    <div className="flex justify-between text-pearl/70">
                      <span>Shipping</span>
                      <span>
                        {order.shipping === 0 ? (
                          <span className="text-green-400">FREE</span>
                        ) : (
                          formatPrice(order.shipping)
                        )}
                      </span>
                    </div>
                    
                    {order.discount > 0 && (
                      <div className="flex justify-between text-pearl/70">
                        <span>Discount</span>
                        <span className="text-green-400">-{formatPrice(order.discount)}</span>
                      </div>
                    )}
                    
                    <Separator className="bg-champagne/20" />
                    
                    <div className="flex justify-between text-pearl text-lg font-semibold">
                      <span>Total Paid</span>
                      <span className="text-champagne">{formatPrice(order.total)}</span>
                    </div>
                  </div>

                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <p className="text-green-400 text-sm text-center">
                      ✅ Payment Confirmed
                    </p>
                  </div>

                  <Button 
                    onClick={() => router.push('/')} 
                    variant="outline"
                    className="w-full border-champagne/30 text-pearl hover:bg-champagne/10"
                  >
                    Continue Shopping
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OrderSuccessPage;