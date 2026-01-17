require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const connectDB = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to Database
connectDB();

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Session configuration
const sessionConfig = {
  secret: process.env.SESSION_SECRET || 'ecommerce-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7 // 1 week
  }
};

// Use MongoDB for session storage if available
try {
  sessionConfig.store = MongoStore.create({
    mongoUrl: process.env.MONGODB_URI || 'mongodb://localhost:27017/shopkart',
    touchAfter: 24 * 3600
  });
} catch (error) {
  console.log('Using memory store for sessions');
}

app.use(session(sessionConfig));

// Auth middleware
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.cart = req.session.cart || [];
  res.locals.wishlist = req.session.wishlist || [];
  next();
});

// Enhanced products database with more details
const products = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    price: 134900,
    originalPrice: 159900,
    discount: 16,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Smartphones',
    brand: 'Apple',
    description: 'The ultimate iPhone with titanium design, A17 Pro chip, and advanced camera system',
    features: ['6.7" Super Retina XDR display', 'A17 Pro chip', '48MP Main camera', '5G capable', 'Titanium design'],
    rating: 4.8,
    reviews: 2847,
    stock: 45,
    isFeatured: true,
    isNew: true
  },
  {
    id: 2,
    name: 'MacBook Pro 16"',
    price: 249900,
    originalPrice: 279900,
    discount: 11,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Laptops',
    brand: 'Apple',
    description: 'Supercharged by M3 Pro or M3 Max chip for exceptional performance',
    features: ['16.2" Liquid Retina XDR display', 'M3 Pro chip', '18GB RAM', '512GB SSD', '22-hour battery'],
    rating: 4.9,
    reviews: 1523,
    stock: 28,
    isFeatured: true
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5',
    price: 29990,
    originalPrice: 34990,
    discount: 14,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Audio',
    brand: 'Sony',
    description: 'Industry-leading noise canceling headphones with premium sound quality',
    features: ['Industry-leading noise cancellation', '30-hour battery life', 'Premium sound quality', 'Multipoint connection'],
    rating: 4.7,
    reviews: 5621,
    stock: 156,
    isFeatured: true
  },
  {
    id: 4,
    name: 'Apple Watch Series 9',
    price: 41900,
    originalPrice: 45900,
    discount: 9,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Wearables',
    brand: 'Apple',
    description: 'Advanced health and fitness tracking with bright always-on display',
    features: ['Always-On Retina display', 'Blood Oxygen sensor', 'ECG app', 'Water resistant', 'Crash Detection'],
    rating: 4.6,
    reviews: 3421,
    stock: 89
  },
  {
    id: 5,
    name: 'Canon EOS R6 Mark II',
    price: 219999,
    originalPrice: 249999,
    discount: 12,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Cameras',
    brand: 'Canon',
    description: 'Professional mirrorless camera with 24.2MP full-frame sensor',
    features: ['24.2MP Full-Frame sensor', '4K 60p video', 'In-body stabilization', 'Dual card slots', 'Weather sealed'],
    rating: 4.9,
    reviews: 892,
    stock: 15,
    isFeatured: true
  },
  {
    id: 6,
    name: 'iPad Pro 12.9"',
    price: 109900,
    originalPrice: 119900,
    discount: 8,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Tablets',
    brand: 'Apple',
    description: 'The ultimate iPad experience with M2 chip and stunning display',
    features: ['12.9" Liquid Retina XDR display', 'M2 chip', 'Apple Pencil support', '5G capable', 'All-day battery'],
    rating: 4.8,
    reviews: 2156,
    stock: 67
  },
  {
    id: 7,
    name: 'PlayStation 5',
    price: 49990,
    originalPrice: 54990,
    discount: 9,
    image: '/images/placeholder.jpg',
    category: 'Gaming',
    subcategory: 'Consoles',
    brand: 'Sony',
    description: 'Next-gen gaming console with stunning graphics and ultra-fast SSD',
    features: ['4K gaming at 120fps', 'Ultra-fast SSD', 'Ray tracing', 'Haptic feedback', 'Tempest 3D AudioTech'],
    rating: 4.9,
    reviews: 8934,
    stock: 34,
    isNew: true
  },
  {
    id: 8,
    name: 'JBL Flip 6',
    price: 11999,
    originalPrice: 14999,
    discount: 20,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Audio',
    brand: 'JBL',
    description: 'Portable Bluetooth speaker with powerful sound and waterproof design',
    features: ['12 hours playtime', 'IP67 waterproof', 'PartyBoost', 'Bold JBL Original Pro Sound'],
    rating: 4.5,
    reviews: 4521,
    stock: 234
  },
  {
    id: 9,
    name: 'Samsung Galaxy S24 Ultra',
    price: 129999,
    originalPrice: 144999,
    discount: 10,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Smartphones',
    brand: 'Samsung',
    description: 'Ultimate Android flagship with S Pen and AI features',
    features: ['6.8" Dynamic AMOLED display', 'Snapdragon 8 Gen 3', '200MP camera', 'S Pen included', 'AI features'],
    rating: 4.7,
    reviews: 3892,
    stock: 78,
    isNew: true
  },
  {
    id: 10,
    name: 'Dell XPS 15',
    price: 159990,
    originalPrice: 179990,
    discount: 11,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Laptops',
    brand: 'Dell',
    description: 'Premium laptop with stunning InfinityEdge display',
    features: ['15.6" 4K OLED display', 'Intel Core i7', '16GB RAM', '512GB SSD', 'NVIDIA RTX 4050'],
    rating: 4.6,
    reviews: 1876,
    stock: 42
  },
  {
    id: 11,
    name: 'GoPro HERO 12',
    price: 44999,
    originalPrice: 49999,
    discount: 10,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Cameras',
    brand: 'GoPro',
    description: 'Ultimate action camera with 5.3K video and HyperSmooth stabilization',
    features: ['5.3K60 video', 'HyperSmooth 6.0', 'Waterproof to 10m', 'HDR photo & video', 'TimeWarp 3.0'],
    rating: 4.7,
    reviews: 2341,
    stock: 91
  },
  {
    id: 12,
    name: 'Bose QuietComfort Earbuds II',
    price: 24990,
    originalPrice: 29990,
    discount: 17,
    image: '/images/placeholder.jpg',
    category: 'Electronics',
    subcategory: 'Audio',
    brand: 'Bose',
    description: 'Premium wireless earbuds with personalized noise cancellation',
    features: ['Personalized noise cancellation', '6-hour battery', 'CustomTune technology', 'IPX4 water resistant'],
    rating: 4.6,
    reviews: 3567,
    stock: 145
  }
];

// Get categories
const getCategories = () => {
  const categories = {};
  products.forEach(p => {
    if (!categories[p.category]) {
      categories[p.category] = new Set();
    }
    categories[p.category].add(p.subcategory);
  });
  
  return Object.keys(categories).map(cat => ({
    name: cat,
    subcategories: Array.from(categories[cat])
  }));
};

// Routes
app.get('/', (req, res) => {
  const featuredProducts = products.filter(p => p.isFeatured);
  const newProducts = products.filter(p => p.isNew);
  const categories = getCategories();
  
  res.render('index', {
    products,
    featuredProducts,
    newProducts,
    categories
  });
});

app.get('/products', (req, res) => {
  const { category, subcategory, search, sort, minPrice, maxPrice } = req.query;
  let filteredProducts = [...products];
  
  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }
  
  // Filter by subcategory
  if (subcategory) {
    filteredProducts = filteredProducts.filter(p => p.subcategory === subcategory);
  }
  
  // Search
  if (search) {
    const searchLower = search.toLowerCase();
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.brand.toLowerCase().includes(searchLower)
    );
  }
  
  // Price filter
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseInt(minPrice));
  }
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseInt(maxPrice));
  }
  
  // Sort
  if (sort === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else if (sort === 'popular') {
    filteredProducts.sort((a, b) => b.reviews - a.reviews);
  }
  
  const categories = getCategories();
  
  res.render('products', {
    products: filteredProducts,
    categories,
    filters: { category, subcategory, search, sort, minPrice, maxPrice }
  });
});

app.get('/product/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    const relatedProducts = products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
    res.render('product', { product, relatedProducts });
  } else {
    res.redirect('/');
  }
});

// Cart routes
app.post('/add-to-cart', (req, res) => {
  const productId = parseInt(req.body.productId);
  const product = products.find(p => p.id === productId);
  
  if (!req.session.cart) {
    req.session.cart = [];
  }
  
  const existingItem = req.session.cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    req.session.cart.push({ ...product, quantity: 1 });
  }
  
  res.json({ success: true, cartCount: req.session.cart.reduce((sum, item) => sum + item.quantity, 0) });
});

app.get('/cart', (req, res) => {
  const cart = req.session.cart || [];
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal + shipping;
  
  res.render('cart', { cart, subtotal, shipping, total });
});

app.post('/update-cart', (req, res) => {
  const { productId, quantity } = req.body;
  const cart = req.session.cart || [];
  const item = cart.find(i => i.id === parseInt(productId));
  
  if (item) {
    if (quantity > 0) {
      item.quantity = parseInt(quantity);
    } else {
      req.session.cart = cart.filter(i => i.id !== parseInt(productId));
    }
  }
  
  const subtotal = req.session.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal + shipping;
  
  res.json({ success: true, subtotal, shipping, total });
});

app.post('/remove-from-cart', (req, res) => {
  const productId = parseInt(req.body.productId);
  req.session.cart = (req.session.cart || []).filter(item => item.id !== productId);
  res.json({ success: true });
});

// Wishlist routes
app.post('/add-to-wishlist', (req, res) => {
  const productId = parseInt(req.body.productId);
  
  if (!req.session.wishlist) {
    req.session.wishlist = [];
  }
  
  if (!req.session.wishlist.includes(productId)) {
    req.session.wishlist.push(productId);
  }
  
  res.json({ success: true, wishlistCount: req.session.wishlist.length });
});

app.post('/remove-from-wishlist', (req, res) => {
  const productId = parseInt(req.body.productId);
  req.session.wishlist = (req.session.wishlist || []).filter(id => id !== productId);
  res.json({ success: true });
});

app.get('/wishlist', (req, res) => {
  const wishlistIds = req.session.wishlist || [];
  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));
  res.render('wishlist', { products: wishlistProducts });
});

// Checkout routes
app.get('/checkout', (req, res) => {
  const cart = req.session.cart || [];
  if (cart.length === 0) {
    return res.redirect('/cart');
  }
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal + shipping;
  
  res.render('checkout', { cart, subtotal, shipping, total });
});

app.post('/place-order', (req, res) => {
  const { name, email, phone, address, city, state, pincode, payment } = req.body;
  const cart = req.session.cart || [];
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal + shipping;
  
  // Generate order ID
  const orderId = 'ORD' + Date.now();
  
  // Clear cart
  req.session.cart = [];
  
  res.render('order-success', {
    orderId,
    total,
    name,
    email,
    address: `${address}, ${city}, ${state} - ${pincode}`
  });
});

// API routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/cart-count', (req, res) => {
  const count = (req.session.cart || []).reduce((sum, item) => sum + item.quantity, 0);
  res.json({ count });
});

app.get('/api/search', (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const results = products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.brand.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  ).slice(0, 5);
  res.json(results);
});

app.listen(PORT, () => {
  console.log(`\n🚀 ShopKart Server Running`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🛍️  E-commerce Platform Ready\n`);
});
