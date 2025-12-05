"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import { fetchUserOrders } from '@/lib/features/orderSlice';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  ShoppingBag, 
  MapPin, 
  Calendar,
  Package,
  Eye,
  Download,
  ArrowLeft,
  Edit
} from 'lucide-react';
import { formatPrice } from '@/lib/utils/currency';
import { downloadInvoice } from '@/lib/utils/invoice';
import { toast } from 'sonner';

const ProfilePage: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { orders, isLoading } = useSelector((state: RootState) => state.orders);
  
  const [activeTab, setActiveTab] = useState('orders');

  console.log('ProfilePage rendered', { isAuthenticated, user: user?.name, ordersCount: orders.length });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Fetch user orders
    dispatch(fetchUserOrders());
  }, [dispatch, isAuthenticated, router]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'processing': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'shipped': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'delivered': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    }
  };

  const handleDownloadInvoice = (order: any) => {
    try {
      downloadInvoice(order);
      toast.success('Invoice downloaded successfully!');
    } catch (error) {
      console.error('Invoice download error:', error);
      toast.error('Failed to download invoice');
    }
  };

  const handleViewOrder = (orderId: string) => {
    router.push(`/order-success?orderId=${orderId}`);
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-luxury-gradient">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => router.back()}
            className="text-pearl hover:text-champagne"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-pearl">
            My Profile
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="glass-morphism border-champagne/20">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-champagne/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="h-8 w-8 text-champagne" />
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-pearl mb-1">
                      {user.name}
                    </h3>
                    <p className="text-pearl/70 text-sm">{user.email}</p>
                    {user.role === 'admin' && (
                      <Badge className="mt-2 bg-champagne text-midnight">
                        Admin
                      </Badge>
                    )}
                  </div>

                  <Separator className="bg-champagne/20 mb-6" />

                  <div className="space-y-2">
                    <Button
                      variant={activeTab === 'orders' ? 'default' : 'ghost'}
                      onClick={() => setActiveTab('orders')}
                      className={`w-full justify-start ${
                        activeTab === 'orders' 
                          ? 'bg-champagne text-midnight' 
                          : 'text-pearl hover:text-champagne hover:bg-champagne/10'
                      }`}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      My Orders
                    </Button>
                    
                    <Button
                      variant={activeTab === 'profile' ? 'default' : 'ghost'}
                      onClick={() => setActiveTab('profile')}
                      className={`w-full justify-start ${
                        activeTab === 'profile' 
                          ? 'bg-champagne text-midnight' 
                          : 'text-pearl hover:text-champagne hover:bg-champagne/10'
                      }`}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Profile Info
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {activeTab === 'orders' && (
                <motion.div
                  key="orders"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <Card className="glass-morphism border-champagne/20">
                    <CardHeader>
                      <CardTitle className="text-pearl font-playfair">
                        Order History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-champagne"></div>
                        </div>
                      ) : orders.length === 0 ? (
                        <div className="text-center py-12">
                          <Package className="h-16 w-16 text-pearl/30 mx-auto mb-4" />
                          <h3 className="text-pearl text-lg font-semibold mb-2">
                            No orders yet
                          </h3>
                          <p className="text-pearl/70 mb-6">
                            Start shopping to see your orders here
                          </p>
                          <Button 
                            onClick={() => router.push('/')}
                            className="luxury-button"
                          >
                            Start Shopping
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {orders.map((order) => (
                            <div 
                              key={order._id}
                              className="border border-champagne/20 rounded-lg p-6 bg-midnight/30"
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h4 className="text-pearl font-semibold text-lg mb-1">
                                    Order #{order.orderNumber}
                                  </h4>
                                  <p className="text-pearl/70 text-sm flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                      day: 'numeric',
                                      month: 'long',
                                      year: 'numeric'
                                    })}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <Badge className={getStatusColor(order.status)}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                  </Badge>
                                  <p className="text-champagne font-semibold text-lg mt-1">
                                    {formatPrice(order.total)}
                                  </p>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                  <p className="text-pearl/70 text-sm mb-1">Items</p>
                                  <div className="space-y-1">
                                    {order.products.slice(0, 2).map((item, index) => (
                                      <p key={index} className="text-pearl text-sm">
                                        {item.name} × {item.quantity}
                                      </p>
                                    ))}
                                    {order.products.length > 2 && (
                                      <p className="text-pearl/70 text-sm">
                                        +{order.products.length - 2} more items
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div>
                                  <p className="text-pearl/70 text-sm mb-1">Shipping Address</p>
                                  <p className="text-pearl text-sm">
                                    {order.shippingAddress.name}
                                  </p>
                                  <p className="text-pearl/70 text-sm">
                                    {order.shippingAddress.city}, {order.shippingAddress.state}
                                  </p>
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-3">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleViewOrder(order._id)}
                                  className="border-champagne/30 text-pearl hover:bg-champagne/10"
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </Button>
                                
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleDownloadInvoice(order)}
                                  className="border-champagne/30 text-pearl hover:bg-champagne/10"
                                >
                                  <Download className="h-4 w-4 mr-2" />
                                  Invoice
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Card className="glass-morphism border-champagne/20">
                    <CardHeader>
                      <CardTitle className="text-pearl font-playfair flex items-center justify-between">
                        Profile Information
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-champagne/30 text-pearl hover:bg-champagne/10"
                        >
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-pearl/70 text-sm mb-1">
                            Full Name
                          </label>
                          <p className="text-pearl text-lg font-semibold">
                            {user.name}
                          </p>
                        </div>
                        
                        <div>
                          <label className="block text-pearl/70 text-sm mb-1">
                            Email Address
                          </label>
                          <p className="text-pearl text-lg font-semibold">
                            {user.email}
                          </p>
                        </div>
                        
                        <div>
                          <label className="block text-pearl/70 text-sm mb-1">
                            Account Type
                          </label>
                          <Badge className="bg-champagne text-midnight">
                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                          </Badge>
                        </div>
                        
                        <div>
                          <label className="block text-pearl/70 text-sm mb-1">
                            Member Since
                          </label>
                          <p className="text-pearl text-lg font-semibold">
                            {new Date().toLocaleDateString('en-IN', {
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>

                      <Separator className="bg-champagne/20" />

                      <div className="bg-champagne/5 border border-champagne/20 rounded-lg p-4">
                        <h4 className="text-pearl font-semibold mb-2">
                          Account Summary
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                          <div>
                            <p className="text-2xl font-bold text-champagne">
                              {orders.length}
                            </p>
                            <p className="text-pearl/70 text-sm">Total Orders</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-champagne">
                              {formatPrice(orders.reduce((sum, order) => sum + order.total, 0))}
                            </p>
                            <p className="text-pearl/70 text-sm">Total Spent</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-champagne">
                              {orders.filter(o => o.status === 'delivered').length}
                            </p>
                            <p className="text-pearl/70 text-sm">Delivered</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProfilePage;