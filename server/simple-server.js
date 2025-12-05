const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:3000', 'https://zs6vtimd04sbnrsl7ogv8p4y.macaly.dev'],
  credentials: true
}));

// Mock data for development
const mockProducts = [
  {
    _id: '1',
    name: 'Midnight Oud',
    description: 'A deep, mysterious fragrance with notes of oud and amber',
    price: 299,
    originalPrice: 399,
    category: 'Men',
    images: [{ url: 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', alt: 'Midnight Oud' }],
    stock: 25,
    size: '100ml',
    rating: { average: 4.8, count: 124 },
    badge: 'Bestseller',
    isFeatured: true,
    isNew: false,
    isActive: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    name: 'Rose Elegance',
    description: 'Delicate rose petals with hints of jasmine and vanilla',
    price: 249,
    category: 'Women',
    images: [{ url: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', alt: 'Rose Elegance' }],
    stock: 30,
    size: '75ml',
    rating: { average: 4.9, count: 89 },
    badge: 'Premium',
    isFeatured: true,
    isNew: true,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

// Mock user for demo
const mockUser = {
  id: '1',
  name: 'Admin User',
  email: 'admin@attar.com',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  wishlist: []
};

// Mock JWT token
const mockToken = 'mock_jwt_token_for_development';

// Routes
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Attar Essence API is running!',
    timestamp: new Date().toISOString()
  });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  console.log('Login attempt:', { email, password });
  
  if (email === 'admin@attar.com' && password === 'admin123') {
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token: mockToken,
        user: mockUser
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  
  console.log('Registration attempt:', { name, email });
  
  const newUser = {
    ...mockUser,
    name,
    email,
    role: 'user'
  };
  
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      token: mockToken,
      user: newUser
    }
  });
});

app.get('/api/auth/me', (req, res) => {
  const authHeader = req.header('Authorization');
  
  if (!authHeader || !authHeader.includes(mockToken)) {
    return res.status(401).json({
      success: false,
      message: 'Invalid token'
    });
  }
  
  res.json({
    success: true,
    data: { user: mockUser }
  });
});

// Products routes
app.get('/api/products', (req, res) => {
  const { category, page = 1, limit = 12 } = req.query;
  
  console.log('Fetching products:', { category, page, limit });
  
  let filteredProducts = mockProducts;
  
  if (category && category !== 'All') {
    filteredProducts = mockProducts.filter(p => p.category === category);
  }
  
  res.json({
    success: true,
    data: {
      products: filteredProducts,
      pagination: {
        currentPage: Number(page),
        totalPages: 1,
        totalProducts: filteredProducts.length,
        hasNextPage: false,
        hasPrevPage: false
      }
    }
  });
});

app.get('/api/products/featured', (req, res) => {
  const featuredProducts = mockProducts.filter(p => p.isFeatured);
  
  console.log('Fetching featured products:', featuredProducts.length);
  
  res.json({
    success: true,
    data: { products: featuredProducts }
  });
});

app.get('/api/products/categories', (req, res) => {
  const categories = [
    { _id: 'Men', count: 1 },
    { _id: 'Women', count: 1 },
    { _id: 'Unisex', count: 0 },
    { _id: 'Premium', count: 0 }
  ];
  
  res.json({
    success: true,
    data: { categories }
  });
});

app.get('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const product = mockProducts.find(p => p._id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    });
  }
  
  res.json({
    success: true,
    data: { product }
  });
});

// Error handling
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Mock API Server running on port ${PORT}`);
  console.log(`🔗 API URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`👤 Demo Login: admin@attar.com / admin123`);
});

module.exports = app;