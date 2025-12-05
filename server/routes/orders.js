const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_1234567890',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'test_secret_key'
});

// Create Razorpay order
router.post('/create-razorpay-order', authenticateToken, async (req, res) => {
  try {
    const { amount, currency, items, shippingAddress } = req.body;

    console.log('Creating Razorpay order:', { amount, currency, itemsCount: items.length });

    // Validate required fields
    if (!amount || !currency || !items || !shippingAddress) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: amount * 100, // Convert to paisa
      currency: currency,
      receipt: `order_${Date.now()}`,
      notes: {
        userId: req.user.userId,
        itemCount: items.length
      }
    });

    console.log('Razorpay order created:', razorpayOrder.id);

    res.json({
      success: true,
      data: {
        razorpayOrder,
        orderDetails: {
          amount,
          currency,
          items,
          shippingAddress
        }
      }
    });

  } catch (error) {
    console.error('Create Razorpay order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order'
    });
  }
});

// Verify payment and create order
router.post('/verify-payment', authenticateToken, async (req, res) => {
  try {
    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      orderDetails
    } = req.body;

    console.log('Verifying payment:', { razorpay_payment_id, razorpay_order_id });

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'test_secret_key')
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      // Payment verified, create order
      const order = new Order({
        user: req.user.userId,
        products: orderDetails.items.map(item => ({
          product: item.product,
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          price: item.price
        })),
        subtotal: orderDetails.subtotal,
        tax: orderDetails.tax,
        shipping: orderDetails.shipping,
        total: orderDetails.total,
        currency: 'INR',
        paymentMethod: 'razorpay',
        paymentStatus: 'completed',
        status: 'confirmed',
        paymentDetails: {
          razorpayPaymentId: razorpay_payment_id,
          razorpayOrderId: razorpay_order_id,
          razorpaySignature: razorpay_signature
        },
        shippingAddress: orderDetails.shippingAddress,
        timeline: [{
          status: 'confirmed',
          message: 'Order confirmed and payment received',
          timestamp: new Date()
        }]
      });

      await order.save();

      console.log('Order created successfully:', order.orderNumber);

      res.json({
        success: true,
        data: order
      });

    } else {
      console.error('Payment signature verification failed');
      res.status(400).json({
        success: false,
        message: 'Payment verification failed'
      });
    }

  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify payment'
    });
  }
});

// Get user orders
router.get('/my-orders', authenticateToken, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    console.log('Fetching user orders:', { userId: req.user.userId, page, limit });

    const orders = await Order.find({ user: req.user.userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('products.product', 'name images');

    const totalOrders = await Order.countDocuments({ user: req.user.userId });

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalOrders / limit),
          totalOrders,
          hasNextPage: page < Math.ceil(totalOrders / limit),
          hasPrevPage: page > 1
        }
      }
    });

  } catch (error) {
    console.error('Get user orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// Get order by ID
router.get('/:orderId', authenticateToken, async (req, res) => {
  try {
    const { orderId } = req.params;

    console.log('Fetching order:', orderId);

    const order = await Order.findOne({
      _id: orderId,
      user: req.user.userId
    }).populate('products.product', 'name images');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: { order }
    });

  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    });
  }
});

// Get all orders (Admin only)
router.get('/admin/all-orders', authenticateToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.'
      });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const status = req.query.status;

    console.log('Admin fetching all orders:', { page, limit, status });

    const filter = {};
    if (status && status !== 'all') {
      filter.status = status;
    }

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('user', 'name email')
      .populate('products.product', 'name images');

    const totalOrders = await Order.countDocuments(filter);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalOrders / limit),
          totalOrders,
          hasNextPage: page < Math.ceil(totalOrders / limit),
          hasPrevPage: page > 1
        }
      }
    });

  } catch (error) {
    console.error('Admin get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
});

// Update order status (Admin only)
router.patch('/:orderId/status', authenticateToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.'
      });
    }

    const { orderId } = req.params;
    const { status, message } = req.body;

    console.log('Admin updating order status:', { orderId, status });

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Add status change to timeline
    order.addStatusChange(status, message || `Order status updated to ${status}`);
    
    await order.save();

    res.json({
      success: true,
      data: { order }
    });

  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status'
    });
  }
});

module.exports = router;