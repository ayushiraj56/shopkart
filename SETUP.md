# Quick Setup Guide

## Node.js Version (Recommended)

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Start the Server**
```bash
npm start
```

3. **Open Browser**
```
http://localhost:3000
```

### Development Mode (Auto-reload)
```bash
npm run dev
```

---

## PHP Version

### Prerequisites
- XAMPP/WAMP/MAMP (includes Apache and PHP)
- PHP 7.4 or higher

### Installation Steps

1. **Install XAMPP**
   - Download from: https://www.apachefriends.org/
   - Install and start Apache

2. **Copy Files**
   - Copy `php-version` folder to `C:\xampp\htdocs\`
   - Copy `public/css/style.css` to `php-version/css/`
   - Copy `public/js/main.js` to `php-version/js/`

3. **Start Apache**
   - Open XAMPP Control Panel
   - Click "Start" for Apache

4. **Open Browser**
```
http://localhost/php-version/
```

---

## Features to Test

### 1. Browse Products
- View product grid on home page
- Search for products
- Click on product cards

### 2. Product Details
- Click "View Details" on any product
- See full product information
- Add to cart from detail page

### 3. Shopping Cart
- Add multiple products
- Update quantities using +/- buttons
- Remove items
- See total calculation
- Free shipping on orders above ₹500

### 4. Wishlist
- Click "Add to Wishlist" on products
- View wishlist page
- Add wishlist items to cart
- Remove from wishlist

### 5. Checkout
- Proceed from cart to checkout
- Fill delivery information
- Select payment method:
  - Cash on Delivery (COD)
  - Credit/Debit Card
  - UPI
  - Net Banking
- Place order

### 6. Order Confirmation
- View order ID
- See order total
- Continue shopping

---

## Customization

### Add More Products
Edit `server.js` (Node.js) or `index.php` (PHP):

```javascript
// Node.js
const products = [
  { 
    id: 9, 
    name: 'New Product', 
    price: 9999, 
    image: '/images/product9.jpg', 
    category: 'Category', 
    description: 'Product description' 
  }
];
```

### Change Colors
Edit `public/css/style.css`:

```css
/* Change primary color */
.btn-primary {
  background: #your-color;
}

/* Change header gradient */
.header {
  background: linear-gradient(135deg, #color1 0%, #color2 100%);
}
```

### Add Real Images
1. Add product images to `public/images/` folder
2. Update image paths in products array
3. Recommended size: 500x500px

---

## Troubleshooting

### Node.js Version

**Port 3000 already in use:**
```javascript
// Change PORT in server.js
const PORT = 3001; // or any available port
```

**Dependencies not installing:**
```bash
npm cache clean --force
npm install
```

### PHP Version

**Page not loading:**
- Check if Apache is running in XAMPP
- Verify file path: `htdocs/php-version/`
- Check PHP errors in XAMPP logs

**Session not working:**
- Ensure session.save_path is writable
- Check php.ini settings

---

## Next Steps

### Add Database (MySQL)
1. Create database in phpMyAdmin
2. Create tables: products, orders, users
3. Update code to use database queries

### Add User Authentication
1. Create login/register pages
2. Add password hashing
3. Protect checkout with login

### Payment Gateway Integration
- Razorpay: https://razorpay.com/docs/
- Stripe: https://stripe.com/docs/
- PayPal: https://developer.paypal.com/

### Email Notifications
- Use PHPMailer or Nodemailer
- Send order confirmations
- Send shipping updates

---

## Support

For issues or questions:
1. Check README.md for detailed documentation
2. Review code comments
3. Test in different browsers

**Happy Coding! 🚀**
