"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Users, 
  ShoppingBag, 
  TrendingUp,
  ArrowLeft,
  Edit,
  Eye,
  RefreshCw
} from 'lucide-react';
import { formatPrice } from '@/lib/utils/currency';

// Mock data for admin dashboard
const mockStats = {
  totalOrders: 156,
  totalRevenue: 1250000, // ₹12.5L
  totalCustomers: 89,
  pendingOrders: 12,
};

const mockRecentOrders = [
  {
    id: '1',
    orderNumber: 'AE000123',
    customer: 'Rahul Sharma',
    total: 24900,
    status: 'confirmed',
    date: '2025-06-22',
    items: 2,
  },
  {
    id: '2',
    orderNumber: 'AE000124',
    customer: 'Priya Gupta',
    total: 19900,
    status: 'processing',
    date: '2025-06-22',
    items: 1,
  },
  {
    id: '3',
    orderNumber: 'AE000125',
    customer: 'Amit Kumar',
    total: 49900,
    status: 'shipped',
    date: '2025-06-21',
    items: 3,
  },
];

const AdminDashboard: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  
  const [activeTab, setActiveTab] = useState('overview');

  console.log('AdminDashboard rendered', { isAuthenticated, userRole: user?.role });

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/');
      return;
    }
  }, [isAuthenticated, user, router]);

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

  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-luxury-gradient">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="text-pearl hover:text-champagne"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-pearl">
              Admin Dashboard
            </h1>
          </div>
          
          <Button className="luxury-button">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-midnight/50 border border-champagne/20">
            <TabsTrigger value="overview" className="data-[state=active]:bg-champagne data-[state=active]:text-midnight">
              Overview
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-champagne data-[state=active]:text-midnight">
              Orders
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-champagne data-[state=active]:text-midnight">
              Products
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-champagne data-[state=active]:text-midnight">
              Customers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="glass-morphism border-champagne/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-pearl/70 text-sm">Total Orders</p>
                        <p className="text-2xl font-bold text-pearl">{mockStats.totalOrders}</p>
                      </div>
                      <Package className="h-8 w-8 text-champagne" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="glass-morphism border-champagne/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-pearl/70 text-sm">Total Revenue</p>
                        <p className="text-2xl font-bold text-pearl">{formatPrice(mockStats.totalRevenue)}</p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-400" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="glass-morphism border-champagne/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-pearl/70 text-sm">Customers</p>
                        <p className="text-2xl font-bold text-pearl">{mockStats.totalCustomers}</p>
                      </div>
                      <Users className="h-8 w-8 text-blue-400" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="glass-morphism border-champagne/20">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-pearl/70 text-sm">Pending Orders</p>
                        <p className="text-2xl font-bold text-pearl">{mockStats.pendingOrders}</p>
                      </div>
                      <ShoppingBag className="h-8 w-8 text-yellow-400" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Recent Orders */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="glass-morphism border-champagne/20">
                <CardHeader>
                  <CardTitle className="text-pearl font-playfair">Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockRecentOrders.map((order) => (
                      <div 
                        key={order.id}
                        className="flex items-center justify-between p-4 border border-champagne/20 rounded-lg bg-midnight/30"
                      >
                        <div className="flex items-center space-x-4">
                          <div>
                            <p className="text-pearl font-semibold">{order.orderNumber}</p>
                            <p className="text-pearl/70 text-sm">{order.customer}</p>
                          </div>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-champagne font-semibold">{formatPrice(order.total)}</p>
                          <p className="text-pearl/70 text-sm">{order.items} items</p>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" className="border-champagne/30 text-pearl hover:bg-champagne/10">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="border-champagne/30 text-pearl hover:bg-champagne/10">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card className="glass-morphism border-champagne/20">
              <CardHeader>
                <CardTitle className="text-pearl font-playfair">All Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Package className="h-16 w-16 text-pearl/30 mx-auto mb-4" />
                  <h3 className="text-pearl text-lg font-semibold mb-2">
                    Order Management
                  </h3>
                  <p className="text-pearl/70 mb-6">
                    Complete order management system coming soon
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <Card className="glass-morphism border-champagne/20">
              <CardHeader>
                <CardTitle className="text-pearl font-playfair">Product Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <ShoppingBag className="h-16 w-16 text-pearl/30 mx-auto mb-4" />
                  <h3 className="text-pearl text-lg font-semibold mb-2">
                    Product Catalog
                  </h3>
                  <p className="text-pearl/70 mb-6">
                    Add, edit, and manage your product inventory
                  </p>
                  <Button className="luxury-button">
                    Add New Product
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <Card className="glass-morphism border-champagne/20">
              <CardHeader>
                <CardTitle className="text-pearl font-playfair">Customer Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="h-16 w-16 text-pearl/30 mx-auto mb-4" />
                  <h3 className="text-pearl text-lg font-semibold mb-2">
                    Customer Database
                  </h3>
                  <p className="text-pearl/70 mb-6">
                    View and manage customer accounts and preferences
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default AdminDashboard;