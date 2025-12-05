const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

// Import models for initialization
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Database connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/attar_essence';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB Connected Successfully');
    
    // Create default admin user if it doesn't exist
    await createDefaultAdmin();
    
    // Seed some sample products if none exist
    await seedSampleProducts();
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Create default admin user
const createDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@attar.com' });
    
    if (!adminExists) {
      const admin = new User({
        name: 'Admin User',
        email: 'admin@attar.com',
        password: 'admin123',
        role: 'admin'
      });
      
      await admin.save();
      console.log('✅ Default admin user created: admin@attar.com / admin123');
    }
  } catch (error) {
    console.error('❌ Error creating default admin:', error);
  }
};

// Seed sample products
const seedSampleProducts = async () => {
  try {
    const productCount = await Product.countDocuments();
    
    if (productCount === 0) {
      const sampleProducts = [
        {
          name: 'Midnight Oud',
          description: 'A deep, mysterious fragrance with notes of oud and amber. Perfect for evening wear and special occasions.',
          price: 299,
          originalPrice: 399,
          category: 'Men',
          images: [{
            url: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
            alt: 'Midnight Oud Perfume'
          }],
          stock: 25,
          size: '100ml',
          fragrance: {
            topNotes: ['Bergamot', 'Lemon'],
            middleNotes: ['Rose', 'Oud'],
            baseNotes: ['Amber', 'Musk'],
            sillage: 'Strong',
            longevity: 'Long Lasting'
          },
          badge: 'Bestseller',
          isFeatured: true,
          rating: { average: 4.8, count: 124 }
        },
        {
          name: 'Rose Elegance',
          description: 'Delicate rose petals with hints of jasmine and vanilla. A feminine fragrance that captures grace and beauty.',
          price: 249,
          category: 'Women',
          images: [{
            url: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
            alt: 'Rose Elegance Perfume'
          }],
          stock: 30,
          size: '75ml',
          fragrance: {
            topNotes: ['Rose', 'Bergamot'],
            middleNotes: ['Jasmine', 'Peony'],
            baseNotes: ['Vanilla', 'White Musk'],
            sillage: 'Moderate',
            longevity: 'Moderate'
          },
          badge: 'Premium',
          isFeatured: true,
          isNew: true,
          rating: { average: 4.9, count: 89 }
        },
        {
          name: 'Urban Legend',
          description: 'Modern citrus blend perfect for everyday wear. Fresh and energizing for the contemporary individual.',
          price: 199,
          category: 'Unisex',
          images: [{
            url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
            alt: 'Urban Legend Perfume'
          }],
          stock: 40,
          size: '50ml',
          fragrance: {
            topNotes: ['Lemon', 'Grapefruit'],
            middleNotes: ['Lavender', 'Geranium'],
            baseNotes: ['Cedar', 'Vetiver'],
            sillage: 'Light',
            longevity: 'Moderate'
          },
          badge: 'Limited',
          isFeatured: true,
          rating: { average: 4.7, count: 156 }
        },
        {
          name: 'Golden Saffron',
          description: 'Rare saffron with royal amber and precious woods. An exclusive fragrance for the discerning connoisseur.',
          price: 499,
          category: 'Premium',
          images: [{
            url: 'https://images.unsplash.com/photo-1607701169481-de2c9e9e53a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
            alt: 'Golden Saffron Perfume'
          }],
          stock: 15,
          size: '120ml',
          fragrance: {
            topNotes: ['Saffron', 'Cardamom'],
            middleNotes: ['Rose', 'Geranium'],
            baseNotes: ['Amber', 'Sandalwood'],
            sillage: 'Very Strong',
            longevity: 'Eternal'
          },
          badge: 'Exclusive',
          isFeatured: true,
          isNew: true,
          rating: { average: 5.0, count: 67 }
        },
        {
          name: 'Ocean Breeze',
          description: 'Fresh aquatic scent with marine minerals. Captures the essence of ocean waves and sea air.',
          price: 179,
          originalPrice: 229,
          category: 'Men',
          images: [{
            url: 'https://images.unsplash.com/photo-1592472387145-e57f6650b669?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
            alt: 'Ocean Breeze Perfume'
          }],
          stock: 35,
          size: '75ml',
          fragrance: {
            topNotes: ['Sea Salt', 'Citrus'],
            middleNotes: ['Marine Accord', 'Lavender'],
            baseNotes: ['Driftwood', 'Musk'],
            sillage: 'Moderate',
            longevity: 'Moderate'
          },
          badge: 'Sale',
          rating: { average: 4.6, count: 203 }
        },
        {
          name: 'Velvet Musk',
          description: 'Sensual musk with velvet florals and warm spices. An intoxicating fragrance for evening romance.',
          price: 329,
          category: 'Women',
          images: [{
            url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
            alt: 'Velvet Musk Perfume'
          }],
          stock: 20,
          size: '100ml',
          fragrance: {
            topNotes: ['Pink Pepper', 'Blackcurrant'],
            middleNotes: ['Rose', 'Patchouli'],
            baseNotes: ['Musk', 'Vanilla'],
            sillage: 'Strong',
            longevity: 'Long Lasting'
          },
          badge: 'New',
          isNew: true,
          rating: { average: 4.8, count: 91 }
        }
      ];

      await Product.insertMany(sampleProducts);
      console.log('✅ Sample products seeded successfully');
    }
  } catch (error) {
    console.error('❌ Error seeding sample products:', error);
  }
};

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Attar Essence API is running!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../build', 'index.html'));
  });
}

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📱 Frontend URL: http://localhost:3000`);
      console.log(`🔗 API URL: http://localhost:${PORT}/api`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
      console.log(`👤 Admin Login: admin@attar.com / admin123`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n⏳ Shutting down gracefully...');
  await mongoose.connection.close();
  console.log('✅ Database connection closed');
  process.exit(0);
});

process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Promise Rejection:', err);
  process.exit(1);
});

startServer();

module.exports = app;