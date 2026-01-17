# 🔧 ShopKart - Commands & Scripts Reference

## 📦 NPM Commands

### Installation
```bash
# Install all dependencies
npm install

# Install specific package
npm install express

# Install dev dependency
npm install --save-dev nodemon
```

### Running the Application
```bash
# Start production server
npm start

# Start development server (auto-reload)
npm run dev

# Start with custom port
PORT=3001 npm start
```

### Package Management
```bash
# Update dependencies
npm update

# Check for outdated packages
npm outdated

# Clean npm cache
npm cache clean --force

# Reinstall all packages
rm -rf node_modules package-lock.json
npm install
```

---

## 🖥️ Server Commands

### Node.js Server
```bash
# Start server directly
node server.js

# Start with environment variable
PORT=3001 node server.js

# Start with nodemon (auto-reload)
nodemon server.js
```

### Check Server Status
```bash
# Check if port 3000 is in use (Windows)
netstat -ano | findstr :3000

# Kill process on port 3000 (Windows)
taskkill /PID <PID> /F
```

---

## 🐘 PHP Commands (XAMPP)

### Start/Stop Apache
```bash
# Start Apache (XAMPP Control Panel)
Click "Start" next to Apache

# Stop Apache
Click "Stop" next to Apache

# Restart Apache
Click "Stop" then "Start"
```

### Command Line (if xampp in PATH)
```bash
# Start Apache
xampp start apache

# Stop Apache
xampp stop apache

# Check status
xampp status
```

### Access PHP Files
```bash
# Copy files to htdocs
xcopy /E /I php-version C:\xampp\htdocs\shopkart

# Navigate to htdocs
cd C:\xampp\htdocs

# Open in browser
start http://localhost/shopkart/
```

---

## 📁 File Operations

### Copy Files
```bash
# Copy CSS to PHP version
copy public\css\style.css php-version\css\

# Copy JavaScript to PHP version
copy public\js\*.js php-version\js\

# Copy images
xcopy /E /I public\images php-version\images
```

### Create Directories
```bash
# Create new directory
mkdir new-folder

# Create nested directories
mkdir -p path\to\folder
```

### View Files
```bash
# List files
dir

# List with details
dir /s

# View file content
type filename.txt

# View file in editor
notepad filename.txt
```

---

## 🔍 Testing Commands

### Test Server
```bash
# Check if server is running
curl http://localhost:3000

# Test API endpoint
curl http://localhost:3000/api/products

# Test with browser
start http://localhost:3000
```

### Test PHP
```bash
# Check PHP version
php -v

# Test PHP file
php -f index.php

# Check PHP configuration
php -i
```

---

## 🛠️ Development Commands

### Code Formatting
```bash
# Format JavaScript (if prettier installed)
npx prettier --write "**/*.js"

# Format CSS
npx prettier --write "**/*.css"
```

### Linting
```bash
# Lint JavaScript (if eslint installed)
npx eslint server.js

# Fix linting issues
npx eslint --fix server.js
```

---

## 🗄️ Database Commands (Future)

### MySQL (XAMPP)
```sql
-- Create database
CREATE DATABASE shopkart;

-- Use database
USE shopkart;

-- Create products table
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255),
    price DECIMAL(10,2),
    description TEXT,
    image VARCHAR(255),
    category VARCHAR(100)
);

-- Insert sample product
INSERT INTO products (name, price, description, image, category)
VALUES ('Smartphone', 29999, 'Latest smartphone', '/images/phone.jpg', 'Electronics');

-- View all products
SELECT * FROM products;
```

### MongoDB (if using)
```bash
# Start MongoDB
mongod

# Connect to MongoDB
mongo

# Use database
use shopkart

# Insert product
db.products.insertOne({
    name: "Smartphone",
    price: 29999,
    description: "Latest smartphone",
    image: "/images/phone.jpg",
    category: "Electronics"
})

# Find all products
db.products.find()
```

---

## 🚀 Deployment Commands

### Prepare for Deployment
```bash
# Install production dependencies only
npm install --production

# Remove dev dependencies
npm prune --production

# Create production build (if applicable)
npm run build
```

### Git Commands
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Add remote repository
git remote add origin <repository-url>

# Push to remote
git push -u origin main
```

### Deploy to Heroku (Example)
```bash
# Login to Heroku
heroku login

# Create Heroku app
heroku create shopkart-app

# Deploy
git push heroku main

# Open app
heroku open

# View logs
heroku logs --tail
```

---

## 🔧 Troubleshooting Commands

### Clear Cache
```bash
# Clear npm cache
npm cache clean --force

# Clear node_modules
rmdir /s /q node_modules
npm install
```

### Check Versions
```bash
# Node.js version
node --version

# npm version
npm --version

# PHP version
php --version

# Check installed packages
npm list

# Check global packages
npm list -g --depth=0
```

### Debug
```bash
# Run with debug output
DEBUG=* node server.js

# Run with verbose npm
npm start --verbose

# Check for errors
node server.js 2>&1 | findstr "error"
```

---

## 📊 Monitoring Commands

### Check Server Performance
```bash
# Monitor server (if pm2 installed)
pm2 start server.js
pm2 status
pm2 logs
pm2 stop server.js

# Monitor resources
tasklist | findstr "node"
```

### Check Disk Space
```bash
# Check disk space
dir

# Check folder size
dir /s
```

---

## 🧪 Testing Scripts

### Manual Testing
```bash
# Test home page
curl http://localhost:3000/

# Test product page
curl http://localhost:3000/product/1

# Test API
curl http://localhost:3000/api/products

# Test cart count
curl http://localhost:3000/api/cart-count
```

### Load Testing (if tools installed)
```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:3000/

# Using wrk
wrk -t12 -c400 -d30s http://localhost:3000/
```

---

## 📝 Useful Shortcuts

### Windows
```bash
# Open command prompt in folder
Shift + Right-click → "Open command window here"

# Open PowerShell
Shift + Right-click → "Open PowerShell window here"

# Open folder in explorer
start .

# Open file in default program
start filename.html
```

### Browser
```
# Open developer tools
F12 or Ctrl+Shift+I

# Refresh page
F5 or Ctrl+R

# Hard refresh (clear cache)
Ctrl+Shift+R or Ctrl+F5

# Open console
Ctrl+Shift+J
```

---

## 🎯 Quick Reference

### Start Development
```bash
npm install
npm run dev
```

### Start Production
```bash
npm install --production
npm start
```

### Start PHP Version
```bash
# Copy files to htdocs
# Start Apache in XAMPP
# Open http://localhost/shopkart/
```

### Common Issues
```bash
# Port in use
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Dependencies not installing
npm cache clean --force
npm install

# Server not starting
node --version  # Check Node.js installed
npm install     # Reinstall dependencies
```

---

## 📚 Documentation Commands

### Generate Documentation (if tools installed)
```bash
# JSDoc for JavaScript
npx jsdoc server.js

# API documentation
npx apidoc -i . -o docs/
```

---

## 🔐 Security Commands

### Check for Vulnerabilities
```bash
# Audit dependencies
npm audit

# Fix vulnerabilities
npm audit fix

# Force fix
npm audit fix --force
```

### Update Dependencies
```bash
# Update all packages
npm update

# Update specific package
npm update express

# Check outdated packages
npm outdated
```

---

**Keep this reference handy for quick command lookup!**
