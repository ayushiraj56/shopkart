# ShopKart - E-Commerce Website

A full-featured e-commerce website similar to Flipkart, built with modern web technologies.

## Features

✅ **Product Catalog** - Browse products with images, descriptions, and prices
✅ **Product Details** - View detailed information about each product
✅ **Shopping Cart** - Add/remove items, update quantities
✅ **Wishlist** - Save favorite products for later
✅ **Checkout Process** - Complete order with delivery information
✅ **Multiple Payment Options** - COD, Card, UPI, Net Banking
✅ **Order Confirmation** - Success page with order details
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Search Functionality** - Find products quickly
✅ **Session Management** - Cart persists across pages

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **EJS** - Templating engine for dynamic HTML
- **Express-Session** - Session management for cart
- **Body-Parser** - Parse incoming request bodies

### Frontend
- **HTML5** - Structure and content
- **CSS3** - Styling with modern features (Grid, Flexbox, Animations)
- **JavaScript (ES6+)** - Client-side interactivity
- **LocalStorage** - Wishlist persistence

### Design Features
- Gradient backgrounds
- Card-based layouts
- Smooth animations and transitions
- Responsive grid system
- Modern UI/UX patterns

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. For development with auto-reload:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

## Project Structure

```
ecommerce-website/
├── public/
│   ├── css/
│   │   └── style.css          # All styles
│   ├── js/
│   │   ├── main.js            # Core functionality
│   │   ├── wishlist.js        # Wishlist features
│   │   └── checkout.js        # Checkout logic
│   └── images/                # Product images
├── views/
│   ├── partials/
│   │   ├── header.ejs         # Header component
│   │   └── footer.ejs         # Footer component
│   ├── index.ejs              # Home page
│   ├── product.ejs            # Product details
│   ├── cart.ejs               # Shopping cart
│   ├── wishlist.ejs           # Wishlist page
│   ├── checkout.ejs           # Checkout form
│   └── order-success.ejs      # Order confirmation
├── server.js                  # Express server
├── package.json               # Dependencies
└── README.md                  # Documentation
```

## Features Breakdown

### 1. Product Catalog
- Grid layout with product cards
- Product images, names, prices, descriptions
- Quick "Add to Cart" buttons
- View details links

### 2. Product Details Page
- Large product image
- Full description
- Add to cart and wishlist buttons
- Product features list

### 3. Shopping Cart
- View all cart items
- Update quantities with +/- buttons
- Remove items
- Real-time total calculation
- Free shipping on orders above ₹500
- Proceed to checkout

### 4. Wishlist
- Save products for later
- Stored in browser localStorage
- Add to cart from wishlist
- Remove from wishlist

### 5. Checkout
- Delivery information form
- Multiple payment methods:
  - Cash on Delivery (COD)
  - Credit/Debit Card
  - UPI
  - Net Banking
- Order summary sidebar
- Form validation

### 6. Order Success
- Order confirmation message
- Order ID generation
- Total amount display
- Continue shopping option

## API Endpoints

- `GET /` - Home page with products
- `GET /product/:id` - Product details
- `GET /cart` - Shopping cart
- `GET /wishlist` - Wishlist page
- `GET /checkout` - Checkout page
- `POST /add-to-cart` - Add product to cart
- `POST /update-cart` - Update cart quantity
- `POST /remove-from-cart` - Remove from cart
- `POST /place-order` - Place order
- `GET /api/products` - Get all products (JSON)
- `GET /api/cart-count` - Get cart count (JSON)

## Customization

### Adding Products
Edit the `products` array in `server.js`:

```javascript
const products = [
  { 
    id: 1, 
    name: 'Product Name', 
    price: 9999, 
    image: '/images/product.jpg', 
    category: 'Category', 
    description: 'Product description' 
  },
  // Add more products...
];
```

### Styling
Modify `public/css/style.css` to change colors, fonts, layouts, etc.

### Payment Integration
To integrate real payment gateways:
- Razorpay
- Stripe
- PayPal
- Paytm

Add the respective SDK and update the checkout logic in `server.js`.

## Future Enhancements

- User authentication and login
- Product categories and filters
- Product reviews and ratings
- Order tracking
- Admin panel for product management
- Database integration (MongoDB/MySQL)
- Email notifications
- Advanced search with filters
- Product recommendations
- Discount coupons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Shopping! 🛒**
