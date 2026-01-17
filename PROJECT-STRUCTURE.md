# ShopKart - Project Structure

## 📁 Complete File Tree

```
E-commercial_website/
│
├── 📄 package.json                 # Node.js dependencies
├── 📄 package-lock.json            # Dependency lock file
├── 📄 server.js                    # Express server (main entry)
├── 📄 README.md                    # Full documentation
├── 📄 SETUP.md                     # Quick setup guide
├── 📄 FEATURES.md                  # Complete feature list
├── 📄 PROJECT-STRUCTURE.md         # This file
│
├── 📁 views/                       # EJS templates (Node.js)
│   ├── 📄 index.ejs               # Home page
│   ├── 📄 product.ejs             # Product detail page
│   ├── 📄 cart.ejs                # Shopping cart page
│   ├── 📄 wishlist.ejs            # Wishlist page
│   ├── 📄 checkout.ejs            # Checkout page
│   ├── 📄 order-success.ejs       # Order confirmation
│   │
│   └── 📁 partials/               # Reusable components
│       ├── 📄 header.ejs          # Header component
│       └── 📄 footer.ejs          # Footer component
│
├── 📁 public/                      # Static assets
│   ├── 📁 css/
│   │   └── 📄 style.css           # All styles (2000+ lines)
│   │
│   ├── 📁 js/
│   │   ├── 📄 main.js             # Core JavaScript
│   │   ├── 📄 wishlist.js         # Wishlist functionality
│   │   └── 📄 checkout.js         # Checkout logic
│   │
│   └── 📁 images/                 # Product images
│       └── 📄 placeholder.jpg     # Fallback image
│
├── 📁 php-version/                 # PHP implementation
│   ├── 📄 index.php               # Home page (PHP)
│   ├── 📄 cart.php                # Cart page (PHP)
│   ├── 📄 checkout.php            # Checkout (PHP)
│   ├── 📄 order-success.php       # Success page (PHP)
│   ├── 📄 add-to-cart.php         # Add to cart handler
│   ├── 📄 remove-from-cart.php    # Remove handler
│   ├── 📄 update-cart.php         # Update quantity handler
│   ├── 📄 place-order.php         # Order processing
│   ├── 📄 README.md               # PHP setup guide
│   │
│   ├── 📁 includes/               # PHP components
│   │   ├── 📄 header.php          # Header
│   │   └── 📄 footer.php          # Footer
│   │
│   ├── 📁 css/                    # Copy from public/css/
│   ├── 📁 js/                     # Copy from public/js/
│   └── 📁 images/                 # Product images
│
└── 📁 node_modules/                # npm packages (auto-generated)
```

---

## 🎯 File Purposes

### Root Level Files

| File | Purpose |
|------|---------|
| `server.js` | Express server, routes, API endpoints |
| `package.json` | Dependencies, scripts, project metadata |
| `README.md` | Complete documentation and guide |
| `SETUP.md` | Quick start installation guide |
| `FEATURES.md` | Detailed feature list |

### Views (EJS Templates)

| File | Purpose | Route |
|------|---------|-------|
| `index.ejs` | Product catalog, home page | `GET /` |
| `product.ejs` | Single product details | `GET /product/:id` |
| `cart.ejs` | Shopping cart with items | `GET /cart` |
| `wishlist.ejs` | Saved wishlist items | `GET /wishlist` |
| `checkout.ejs` | Checkout form and summary | `GET /checkout` |
| `order-success.ejs` | Order confirmation | After order placement |
| `partials/header.ejs` | Navigation, search, cart count | Included in all pages |
| `partials/footer.ejs` | Footer links, contact info | Included in all pages |

### Public Assets

| File | Purpose | Size |
|------|---------|------|
| `css/style.css` | All styling, responsive design | ~2000 lines |
| `js/main.js` | Cart, wishlist, search, notifications | ~200 lines |
| `js/wishlist.js` | Wishlist page functionality | ~50 lines |
| `js/checkout.js` | Payment form handling | ~80 lines |

### PHP Version

| File | Purpose |
|------|---------|
| `index.php` | Home page with products |
| `cart.php` | Shopping cart display |
| `checkout.php` | Checkout form |
| `order-success.php` | Order confirmation |
| `add-to-cart.php` | POST handler for adding items |
| `remove-from-cart.php` | POST handler for removing items |
| `update-cart.php` | POST handler for quantity updates |
| `place-order.php` | Order processing and redirect |
| `includes/header.php` | Header component |
| `includes/footer.php` | Footer component |

---

## 🔄 Data Flow

### Node.js Version

```
User Request
    ↓
Express Server (server.js)
    ↓
Route Handler
    ↓
Session Management
    ↓
EJS Template Rendering
    ↓
HTML Response
    ↓
Client-side JavaScript
    ↓
User Interaction
```

### PHP Version

```
User Request
    ↓
PHP Script (index.php, cart.php, etc.)
    ↓
Session Management
    ↓
HTML Generation
    ↓
Response to Browser
    ↓
Client-side JavaScript
    ↓
User Interaction
```

---

## 🛣️ Routes & Endpoints

### Node.js Routes

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/` | Home page with products |
| GET | `/product/:id` | Product detail page |
| GET | `/cart` | Shopping cart |
| GET | `/wishlist` | Wishlist page |
| GET | `/checkout` | Checkout form |
| POST | `/add-to-cart` | Add product to cart (JSON) |
| POST | `/update-cart` | Update cart quantity (JSON) |
| POST | `/remove-from-cart` | Remove from cart (JSON) |
| POST | `/place-order` | Process order |
| GET | `/api/products` | Get all products (JSON) |
| GET | `/api/cart-count` | Get cart count (JSON) |

### PHP Pages

| File | Purpose |
|------|---------|
| `index.php` | Home page |
| `cart.php` | Cart display |
| `checkout.php` | Checkout form |
| `order-success.php` | Success page |
| `add-to-cart.php` | Add to cart (POST) |
| `update-cart.php` | Update quantity (POST) |
| `remove-from-cart.php` | Remove item (POST) |
| `place-order.php` | Process order (POST) |

---

## 💾 Data Storage

### Session Data (Server-side)
```javascript
{
  cart: [
    {
      id: 1,
      name: "Product Name",
      price: 9999,
      image: "/images/product.jpg",
      quantity: 2
    }
  ]
}
```

### LocalStorage (Client-side)
```javascript
{
  wishlist: [1, 3, 5, 7] // Product IDs
}
```

---

## 🎨 CSS Architecture

```
style.css
├── Reset & Base Styles
├── Header & Navigation
├── Hero Section
├── Product Grid & Cards
├── Product Detail Page
├── Shopping Cart
├── Checkout Form
├── Order Success
├── Footer
├── Buttons & Forms
├── Notifications
└── Responsive Media Queries
```

---

## 📦 Dependencies

### Node.js (package.json)

```json
{
  "dependencies": {
    "express": "^4.18.2",        // Web framework
    "ejs": "^3.1.9",             // Template engine
    "body-parser": "^1.20.2",    // Parse request bodies
    "express-session": "^1.17.3" // Session management
  },
  "devDependencies": {
    "nodemon": "^3.0.1"          // Auto-reload in dev
  }
}
```

### PHP Requirements
- PHP 7.4+
- Apache/Nginx
- Session support (enabled by default)

---

## 🚀 Deployment Structure

### Node.js Deployment
```
Production Server
├── server.js
├── package.json
├── views/
├── public/
└── node_modules/
```

### PHP Deployment
```
Web Server (htdocs/www)
├── index.php
├── cart.php
├── checkout.php
├── includes/
├── css/
├── js/
└── images/
```

---

## 📊 Code Statistics

| Metric | Count |
|--------|-------|
| Total Files | 30+ |
| Total Lines | 3000+ |
| HTML/EJS Files | 8 |
| PHP Files | 10 |
| CSS Lines | 2000+ |
| JavaScript Lines | 400+ |
| Components | 12 |
| Routes | 11 |

---

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | npm configuration, scripts, dependencies |
| `package-lock.json` | Exact dependency versions |
| `.gitignore` | Git ignore rules (if using Git) |

---

## 📝 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main documentation |
| `SETUP.md` | Installation guide |
| `FEATURES.md` | Feature list |
| `PROJECT-STRUCTURE.md` | This file |
| `php-version/README.md` | PHP setup guide |

---

**Last Updated**: January 2026
