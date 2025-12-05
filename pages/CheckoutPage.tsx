"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AppDispatch, RootState } from '@/lib/store';
import { 
  setShippingAddress, 
  createRazorpayOrder, 
  verifyPaymentAndCreateOrder,
  clearError,
  ShippingAddress 
} from '@/lib/features/orderSlice';
import { clearCart } from '@/lib/features/cartSlice';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingBag, 
  CreditCard, 
  MapPin, 
  Phone, 
  User, 
  Mail,
  ArrowLeft,
  Lock,
  CheckCircle
} from 'lucide-react';
import { formatPrice, calculateGST, calculateTotal } from '@/lib/utils/currency';
import { toast } from 'sonner';

// Declare Razorpay for TypeScript
declare global {
  interface Window {
    Razorpay: any;
  }
}

const CheckoutPage: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  
  const { items: cartItems, total: cartTotal } = useSelector((state: RootState) => state.cart);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { checkoutData, isProcessing, error } = useSelector((state: RootState) => state.orders);
  
  const [formData, setFormData] = useState<ShippingAddress>({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
  });
  
  const [isFormValid, setIsFormValid] = useState(false);
  const [step, setStep] = useState<'address' | 'payment' | 'processing'>('address');

  console.log('CheckoutPage rendered', { cartItemsCount: cartItems.length, step });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?redirect=/checkout');
      return;
    }

    if (cartItems.length === 0) {
      router.push('/');
      return;
    }

    // Load Razorpay script
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [isAuthenticated, cartItems.length, router]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    const isValid = Object.values(formData).every(value => value.trim() !== '');
    setIsFormValid(isValid);
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const subtotal = Math.round(cartTotal * 83); // Convert USD to INR
  const gstAmount = calculateGST(subtotal);
  const shippingAmount = subtotal > 2000 ? 0 : 100; // Free shipping above ₹2000
  const finalTotal = calculateTotal(subtotal, gstAmount, shippingAmount);

  const orderItems = cartItems.map(item => ({
    product: item.id,
    name: item.name,
    image: item.image,
    quantity: item.quantity,
    price: Math.round(item.price * 83), // Convert to INR
  }));

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    dispatch(setShippingAddress(formData));
    setStep('payment');
    console.log('Address submitted, moving to payment');
  };

  const handlePayment = async () => {
    if (!isFormValid) return;

    try {
      setStep('processing');
      console.log('Initiating payment process...');

      // Create Razorpay order
      const razorpayOrderResult = await dispatch(createRazorpayOrder({
        amount: finalTotal,
        currency: 'INR',
        items: orderItems,
        shippingAddress: formData,
      }));

      if (createRazorpayOrder.rejected.match(razorpayOrderResult)) {
        throw new Error(razorpayOrderResult.payload as string);
      }

      const { razorpayOrder } = razorpayOrderResult.payload;

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_1234567890',
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Attar Essence',
        description: 'Premium Perfumes & Attars',
        order_id: razorpayOrder.id,
        handler: async (response: any) => {
          console.log('Payment successful:', response);
          
          try {
            // Verify payment and create order
            const verifyResult = await dispatch(verifyPaymentAndCreateOrder({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              orderDetails: {
                items: orderItems,
                shippingAddress: formData,
                subtotal,
                tax: gstAmount,
                shipping: shippingAmount,
                total: finalTotal,
              },
            }));

            if (verifyPaymentAndCreateOrder.fulfilled.match(verifyResult)) {
              // Clear cart
              dispatch(clearCart());
              
              // Show success toast
              toast.success('Order placed successfully!');
              
              // Redirect to order success page
              router.push(`/order-success?orderId=${verifyResult.payload._id}`);
            } else {
              throw new Error('Payment verification failed');
            }
          } catch (error) {
            console.error('Payment verification error:', error);
            toast.error('Payment verification failed. Please contact support.');
            setStep('payment');
          }
        },
        modal: {
          ondismiss: () => {
            console.log('Payment modal dismissed');
            setStep('payment');
          },
        },
        prefill: {
          name: formData.name,
          contact: formData.phone,
        },
        theme: {
          color: '#F7E7CE',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (error: any) {
      console.error('Payment initiation error:', error);
      toast.error(error.message || 'Failed to initiate payment');
      setStep('payment');
    }
  };

  if (cartItems.length === 0) {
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
            Checkout
          </h1>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 ${step === 'address' ? 'text-champagne' : step === 'payment' || step === 'processing' ? 'text-green-400' : 'text-pearl/50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 'address' ? 'border-champagne bg-champagne/20' : step === 'payment' || step === 'processing' ? 'border-green-400 bg-green-400/20' : 'border-pearl/50'}`}>
                {step === 'payment' || step === 'processing' ? <CheckCircle className="h-4 w-4" /> : '1'}
              </div>
              <span className="font-medium">Address</span>
            </div>
            
            <div className={`w-12 h-px ${step === 'payment' || step === 'processing' ? 'bg-green-400' : 'bg-pearl/30'}`} />
            
            <div className={`flex items-center space-x-2 ${step === 'payment' ? 'text-champagne' : step === 'processing' ? 'text-green-400' : 'text-pearl/50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 'payment' ? 'border-champagne bg-champagne/20' : step === 'processing' ? 'border-green-400 bg-green-400/20' : 'border-pearl/50'}`}>
                {step === 'processing' ? <CheckCircle className="h-4 w-4" /> : '2'}
              </div>
              <span className="font-medium">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address Form */}
            {step === 'address' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="glass-morphism border-champagne/20">
                  <CardHeader>
                    <CardTitle className="text-pearl font-playfair flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddressSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-pearl text-sm font-medium mb-2">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-pearl/50" />
                            <Input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="pl-10 bg-midnight/50 border-champagne/30 text-pearl"
                              placeholder="Enter your full name"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-pearl text-sm font-medium mb-2">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 h-4 w-4 text-pearl/50" />
                            <Input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              required
                              className="pl-10 bg-midnight/50 border-champagne/30 text-pearl"
                              placeholder="+91 98765 43210"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-pearl text-sm font-medium mb-2">
                          Street Address *
                        </label>
                        <Input
                          type="text"
                          name="street"
                          value={formData.street}
                          onChange={handleInputChange}
                          required
                          className="bg-midnight/50 border-champagne/30 text-pearl"
                          placeholder="House number, street name, area"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-pearl text-sm font-medium mb-2">
                            City *
                          </label>
                          <Input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                            className="bg-midnight/50 border-champagne/30 text-pearl"
                            placeholder="City"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-pearl text-sm font-medium mb-2">
                            State *
                          </label>
                          <Input
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            required
                            className="bg-midnight/50 border-champagne/30 text-pearl"
                            placeholder="State"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-pearl text-sm font-medium mb-2">
                            Pin Code *
                          </label>
                          <Input
                            type="text"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            required
                            className="bg-midnight/50 border-champagne/30 text-pearl"
                            placeholder="400001"
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={!isFormValid}
                        className="w-full luxury-button py-3"
                      >
                        Continue to Payment
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Payment Methods */}
            {step === 'payment' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="glass-morphism border-champagne/20">
                  <CardHeader>
                    <CardTitle className="text-pearl font-playfair flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Payment Method
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 border border-champagne/30 rounded-lg bg-champagne/5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">PAY</span>
                          </div>
                          <div>
                            <h3 className="text-pearl font-medium">Razorpay</h3>
                            <p className="text-pearl/70 text-sm">UPI, Cards, Wallets & More</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                          Secure
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-pearl/70 text-sm">
                      <Lock className="h-4 w-4" />
                      <span>Your payment information is encrypted and secure</span>
                    </div>

                    <Button
                      onClick={handlePayment}
                      disabled={isProcessing}
                      className="w-full luxury-button py-3"
                    >
                      {isProcessing ? 'Processing...' : `Pay ${formatPrice(finalTotal)}`}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Processing */}
            {step === 'processing' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-champagne mx-auto mb-4"></div>
                <h3 className="text-pearl text-xl font-semibold mb-2">Processing Payment</h3>
                <p className="text-pearl/70">Please don't close this page...</p>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24"
            >
              <Card className="glass-morphism border-champagne/20">
                <CardHeader>
                  <CardTitle className="text-pearl font-playfair flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="text-pearl text-sm font-medium line-clamp-1">
                            {item.name}
                          </h4>
                          <p className="text-pearl/70 text-xs">
                            Qty: {item.quantity} × {formatPrice(Math.round(item.price * 83))}
                          </p>
                        </div>
                        <span className="text-champagne font-semibold text-sm">
                          {formatPrice(Math.round(item.price * item.quantity * 83))}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="bg-champagne/20" />

                  {/* Pricing Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-pearl/70">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-pearl/70">
                      <span>GST (18%)</span>
                      <span>{formatPrice(gstAmount)}</span>
                    </div>
                    <div className="flex justify-between text-pearl/70">
                      <span>Shipping</span>
                      <span>
                        {shippingAmount === 0 ? (
                          <span className="text-green-400">FREE</span>
                        ) : (
                          formatPrice(shippingAmount)
                        )}
                      </span>
                    </div>
                    
                    <Separator className="bg-champagne/20" />
                    
                    <div className="flex justify-between text-pearl text-lg font-semibold">
                      <span>Total</span>
                      <span className="text-champagne">{formatPrice(finalTotal)}</span>
                    </div>
                  </div>

                  {shippingAmount === 0 && (
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                      <p className="text-green-400 text-sm text-center">
                        🎉 You got free shipping!
                      </p>
                    </div>
                  )}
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

export default CheckoutPage;