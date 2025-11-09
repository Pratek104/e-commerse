import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Beauty', 'Food']

const products = [
  // Electronics
  { name: 'Wireless Headphones', description: 'High-quality wireless headphones with noise cancellation', price: 89.99, category: 'Electronics', stock: 50, featured: true },
  { name: 'Smart Watch', description: 'Fitness tracking smartwatch with heart rate monitor', price: 199.99, category: 'Electronics', stock: 30, featured: true },
  { name: 'Laptop Stand', description: 'Ergonomic aluminum laptop stand', price: 39.99, category: 'Electronics', stock: 100 },
  { name: 'USB-C Hub', description: '7-in-1 USB-C hub with HDMI and card reader', price: 49.99, category: 'Electronics', stock: 75 },
  { name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with precision tracking', price: 29.99, category: 'Electronics', stock: 120 },
  { name: 'Mechanical Keyboard', description: 'RGB mechanical gaming keyboard', price: 129.99, category: 'Electronics', stock: 45, featured: true },
  { name: 'Webcam HD', description: '1080p HD webcam with built-in microphone', price: 69.99, category: 'Electronics', stock: 60 },
  { name: 'Portable Charger', description: '20000mAh portable power bank', price: 34.99, category: 'Electronics', stock: 200 },
  { name: 'Bluetooth Speaker', description: 'Waterproof portable Bluetooth speaker', price: 59.99, category: 'Electronics', stock: 80 },
  { name: 'Phone Case', description: 'Protective phone case with card holder', price: 19.99, category: 'Electronics', stock: 150 },
  { name: 'Screen Protector', description: 'Tempered glass screen protector', price: 12.99, category: 'Electronics', stock: 300 },
  { name: 'Cable Organizer', description: 'Cable management organizer set', price: 15.99, category: 'Electronics', stock: 100 },
  { name: 'LED Desk Lamp', description: 'Adjustable LED desk lamp with USB port', price: 44.99, category: 'Electronics', stock: 70 },
  
  // Clothing
  { name: 'Cotton T-Shirt', description: 'Comfortable 100% cotton t-shirt', price: 24.99, category: 'Clothing', stock: 200, featured: true },
  { name: 'Denim Jeans', description: 'Classic fit denim jeans', price: 59.99, category: 'Clothing', stock: 150 },
  { name: 'Hoodie', description: 'Warm fleece hoodie with front pocket', price: 49.99, category: 'Clothing', stock: 100 },
  { name: 'Running Shoes', description: 'Lightweight running shoes with cushioning', price: 89.99, category: 'Clothing', stock: 80 },
  { name: 'Winter Jacket', description: 'Insulated winter jacket with hood', price: 129.99, category: 'Clothing', stock: 60 },
  { name: 'Yoga Pants', description: 'Stretchy yoga pants for comfort', price: 39.99, category: 'Clothing', stock: 120 },
  { name: 'Baseball Cap', description: 'Adjustable baseball cap', price: 19.99, category: 'Clothing', stock: 150 },
  { name: 'Socks Pack', description: 'Pack of 6 cotton socks', price: 14.99, category: 'Clothing', stock: 200 },
  { name: 'Leather Belt', description: 'Genuine leather belt', price: 34.99, category: 'Clothing', stock: 90 },
  { name: 'Sunglasses', description: 'UV protection sunglasses', price: 29.99, category: 'Clothing', stock: 110 },
  { name: 'Backpack', description: 'Durable travel backpack', price: 54.99, category: 'Clothing', stock: 70 },
  { name: 'Wallet', description: 'Slim leather wallet', price: 24.99, category: 'Clothing', stock: 130 },
  { name: 'Scarf', description: 'Warm winter scarf', price: 22.99, category: 'Clothing', stock: 85 },
  
  // Books
  { name: 'The Great Novel', description: 'Bestselling fiction novel', price: 16.99, category: 'Books', stock: 100 },
  { name: 'Cooking Masterclass', description: 'Complete guide to cooking', price: 29.99, category: 'Books', stock: 75, featured: true },
  { name: 'Programming Guide', description: 'Learn programming from scratch', price: 39.99, category: 'Books', stock: 60 },
  { name: 'History of Art', description: 'Comprehensive art history book', price: 44.99, category: 'Books', stock: 50 },
  { name: 'Self-Help Book', description: 'Transform your life', price: 19.99, category: 'Books', stock: 120 },
  { name: 'Science Fiction', description: 'Epic sci-fi adventure', price: 14.99, category: 'Books', stock: 90 },
  { name: 'Biography', description: 'Inspiring life story', price: 21.99, category: 'Books', stock: 70 },
  { name: 'Travel Guide', description: 'Complete travel guide', price: 24.99, category: 'Books', stock: 65 },
  { name: 'Cookbook', description: 'Healthy recipes cookbook', price: 27.99, category: 'Books', stock: 80 },
  { name: 'Mystery Novel', description: 'Thrilling mystery story', price: 15.99, category: 'Books', stock: 95 },
  
  // Home & Garden
  { name: 'Coffee Maker', description: 'Programmable coffee maker', price: 79.99, category: 'Home & Garden', stock: 50, featured: true },
  { name: 'Blender', description: 'High-speed blender for smoothies', price: 69.99, category: 'Home & Garden', stock: 60 },
  { name: 'Vacuum Cleaner', description: 'Powerful cordless vacuum', price: 199.99, category: 'Home & Garden', stock: 40 },
  { name: 'Air Purifier', description: 'HEPA air purifier', price: 149.99, category: 'Home & Garden', stock: 45 },
  { name: 'Bed Sheets Set', description: 'Soft cotton bed sheets', price: 49.99, category: 'Home & Garden', stock: 80 },
  { name: 'Throw Pillows', description: 'Decorative throw pillows set', price: 34.99, category: 'Home & Garden', stock: 100 },
  { name: 'Wall Clock', description: 'Modern wall clock', price: 29.99, category: 'Home & Garden', stock: 70 },
  { name: 'Plant Pot', description: 'Ceramic plant pot with drainage', price: 19.99, category: 'Home & Garden', stock: 120 },
  { name: 'Candle Set', description: 'Scented candle set', price: 24.99, category: 'Home & Garden', stock: 90 },
  { name: 'Picture Frame', description: 'Wooden picture frame', price: 16.99, category: 'Home & Garden', stock: 110 },
  { name: 'Kitchen Knife Set', description: 'Professional knife set', price: 89.99, category: 'Home & Garden', stock: 55 },
  { name: 'Cutting Board', description: 'Bamboo cutting board', price: 22.99, category: 'Home & Garden', stock: 85 },
  { name: 'Storage Bins', description: 'Stackable storage bins', price: 27.99, category: 'Home & Garden', stock: 95 },
  
  // Sports
  { name: 'Yoga Mat', description: 'Non-slip yoga mat', price: 29.99, category: 'Sports', stock: 100, featured: true },
  { name: 'Dumbbells Set', description: 'Adjustable dumbbells', price: 89.99, category: 'Sports', stock: 50 },
  { name: 'Resistance Bands', description: 'Set of resistance bands', price: 19.99, category: 'Sports', stock: 120 },
  { name: 'Jump Rope', description: 'Speed jump rope', price: 12.99, category: 'Sports', stock: 150 },
  { name: 'Water Bottle', description: 'Insulated water bottle', price: 24.99, category: 'Sports', stock: 200 },
  { name: 'Gym Bag', description: 'Spacious gym duffel bag', price: 39.99, category: 'Sports', stock: 80 },
  { name: 'Tennis Racket', description: 'Professional tennis racket', price: 119.99, category: 'Sports', stock: 40 },
  { name: 'Basketball', description: 'Official size basketball', price: 29.99, category: 'Sports', stock: 70 },
  { name: 'Soccer Ball', description: 'Professional soccer ball', price: 34.99, category: 'Sports', stock: 65 },
  { name: 'Bike Helmet', description: 'Safety bike helmet', price: 49.99, category: 'Sports', stock: 60 },
  { name: 'Fitness Tracker', description: 'Activity fitness tracker', price: 59.99, category: 'Sports', stock: 75 },
  { name: 'Swimming Goggles', description: 'Anti-fog swimming goggles', price: 16.99, category: 'Sports', stock: 100 },
  
  // Toys
  { name: 'Building Blocks', description: 'Creative building blocks set', price: 34.99, category: 'Toys', stock: 90 },
  { name: 'Puzzle Game', description: '1000-piece jigsaw puzzle', price: 19.99, category: 'Toys', stock: 80 },
  { name: 'Action Figure', description: 'Collectible action figure', price: 24.99, category: 'Toys', stock: 100 },
  { name: 'Board Game', description: 'Family board game', price: 39.99, category: 'Toys', stock: 70, featured: true },
  { name: 'Remote Control Car', description: 'RC car with remote', price: 49.99, category: 'Toys', stock: 60 },
  { name: 'Stuffed Animal', description: 'Soft plush teddy bear', price: 19.99, category: 'Toys', stock: 120 },
  { name: 'Art Supplies', description: 'Complete art supplies kit', price: 29.99, category: 'Toys', stock: 85 },
  { name: 'Science Kit', description: 'Educational science kit', price: 44.99, category: 'Toys', stock: 55 },
  { name: 'Doll House', description: 'Wooden doll house', price: 79.99, category: 'Toys', stock: 40 },
  { name: 'Play-Doh Set', description: 'Colorful Play-Doh set', price: 16.99, category: 'Toys', stock: 110 },
  
  // Beauty
  { name: 'Face Moisturizer', description: 'Hydrating face moisturizer', price: 29.99, category: 'Beauty', stock: 100 },
  { name: 'Shampoo & Conditioner', description: 'Nourishing hair care set', price: 24.99, category: 'Beauty', stock: 120, featured: true },
  { name: 'Makeup Brush Set', description: 'Professional makeup brushes', price: 39.99, category: 'Beauty', stock: 70 },
  { name: 'Perfume', description: 'Elegant fragrance', price: 59.99, category: 'Beauty', stock: 60 },
  { name: 'Nail Polish Set', description: 'Colorful nail polish collection', price: 19.99, category: 'Beauty', stock: 90 },
  { name: 'Face Mask', description: 'Hydrating sheet masks', price: 14.99, category: 'Beauty', stock: 150 },
  { name: 'Hair Dryer', description: 'Professional hair dryer', price: 69.99, category: 'Beauty', stock: 50 },
  { name: 'Lip Balm Set', description: 'Moisturizing lip balm set', price: 12.99, category: 'Beauty', stock: 130 },
  { name: 'Body Lotion', description: 'Nourishing body lotion', price: 16.99, category: 'Beauty', stock: 110 },
  { name: 'Sunscreen', description: 'SPF 50 sunscreen', price: 18.99, category: 'Beauty', stock: 140 },
  
  // Food
  { name: 'Organic Coffee', description: 'Premium organic coffee beans', price: 19.99, category: 'Food', stock: 100 },
  { name: 'Green Tea', description: 'Organic green tea bags', price: 12.99, category: 'Food', stock: 150 },
  { name: 'Protein Powder', description: 'Whey protein powder', price: 49.99, category: 'Food', stock: 80, featured: true },
  { name: 'Granola Bars', description: 'Healthy granola bars pack', price: 14.99, category: 'Food', stock: 200 },
  { name: 'Olive Oil', description: 'Extra virgin olive oil', price: 24.99, category: 'Food', stock: 90 },
  { name: 'Honey', description: 'Pure organic honey', price: 16.99, category: 'Food', stock: 110 },
  { name: 'Nuts Mix', description: 'Mixed nuts pack', price: 18.99, category: 'Food', stock: 120 },
  { name: 'Dark Chocolate', description: 'Premium dark chocolate', price: 9.99, category: 'Food', stock: 180 },
  { name: 'Pasta', description: 'Italian pasta pack', price: 7.99, category: 'Food', stock: 250 },
  { name: 'Spice Set', description: 'Essential spices collection', price: 29.99, category: 'Food', stock: 70 },
]

async function main() {
  console.log('Starting seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@hamropasal.com' },
    update: {},
    create: {
      email: 'admin@hamropasal.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'admin'
    }
  })

  console.log('Admin user created:', admin.email)

  // Create test user
  const testUserPassword = await bcrypt.hash('test123', 10)
  const testUser = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test User',
      password: testUserPassword,
      role: 'user'
    }
  })

  console.log('Test user created:', testUser.email)

  // Create products with name-specific images
  const productImages: Record<string, string> = {
    'Wireless Headphones': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    'Smart Watch': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    'Laptop Stand': 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    'USB-C Hub': 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    'Wireless Mouse': 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    'Mechanical Keyboard': 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    'Webcam HD': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop',
    'Portable Charger': 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    'Bluetooth Speaker': 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    'Phone Case': 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
    'Screen Protector': 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop',
    'Cable Organizer': 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    'LED Desk Lamp': 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&h=400&fit=crop',
    
    'Cotton T-Shirt': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    'Denim Jeans': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    'Hoodie': 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    'Running Shoes': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    'Winter Jacket': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    'Yoga Pants': 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=400&fit=crop',
    'Baseball Cap': 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop',
    'Socks Pack': 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400&h=400&fit=crop',
    'Leather Belt': 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=400&h=400&fit=crop',
    'Sunglasses': 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop',
    'Backpack': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    'Wallet': 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
    'Scarf': 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop',
    
    'The Great Novel': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
    'Cooking Masterclass': 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    'Programming Guide': 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=400&fit=crop',
    'History of Art': 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop',
    'Self-Help Book': 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=400&fit=crop',
    'Science Fiction': 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop',
    'Biography': 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=400&fit=crop',
    'Travel Guide': 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=400&fit=crop',
    'Cookbook': 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=400&h=400&fit=crop',
    'Mystery Novel': 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
    
    'Coffee Maker': 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop',
    'Blender': 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop',
    'Vacuum Cleaner': 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop',
    'Air Purifier': 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&h=400&fit=crop',
    'Bed Sheets Set': 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400&h=400&fit=crop',
    'Throw Pillows': 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=400&fit=crop',
    'Wall Clock': 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=400&fit=crop',
    'Plant Pot': 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop',
    'Candle Set': 'https://images.unsplash.com/photo-1602874801006-e24b3a99f88a?w=400&h=400&fit=crop',
    'Picture Frame': 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&h=400&fit=crop',
    'Kitchen Knife Set': 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&h=400&fit=crop',
    'Cutting Board': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&h=400&fit=crop',
    'Storage Bins': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    
    'Yoga Mat': 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    'Dumbbells Set': 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop',
    'Resistance Bands': 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400&h=400&fit=crop',
    'Jump Rope': 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=400&fit=crop',
    'Water Bottle': 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    'Gym Bag': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    'Tennis Racket': 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&h=400&fit=crop',
    'Basketball': 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400&h=400&fit=crop',
    'Soccer Ball': 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=400&h=400&fit=crop',
    'Bike Helmet': 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=400&fit=crop',
    'Fitness Tracker': 'https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=400&h=400&fit=crop',
    'Swimming Goggles': 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=400&h=400&fit=crop',
    
    'Building Blocks': 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
    'Puzzle Game': 'https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=400&h=400&fit=crop',
    'Action Figure': 'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=400&h=400&fit=crop',
    'Board Game': 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400&h=400&fit=crop',
    'Remote Control Car': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    'Stuffed Animal': 'https://images.unsplash.com/photo-1530325553241-4f6e7690cf36?w=400&h=400&fit=crop',
    'Art Supplies': 'https://images.unsplash.com/photo-1596548438137-d51ea5c83ca5?w=400&h=400&fit=crop',
    'Science Kit': 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400&h=400&fit=crop',
    'Doll House': 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
    'Play-Doh Set': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    
    'Face Moisturizer': 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop',
    'Shampoo & Conditioner': 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop',
    'Makeup Brush Set': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    'Perfume': 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    'Nail Polish Set': 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=400&fit=crop',
    'Face Mask': 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop',
    'Hair Dryer': 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop',
    'Lip Balm Set': 'https://images.unsplash.com/photo-1590156206169-de7e19f50e62?w=400&h=400&fit=crop',
    'Body Lotion': 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop',
    'Sunscreen': 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    
    'Organic Coffee': 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
    'Green Tea': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=400&fit=crop',
    'Protein Powder': 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=400&h=400&fit=crop',
    'Granola Bars': 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=400&fit=crop',
    'Olive Oil': 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',
    'Honey': 'https://images.unsplash.com/photo-1587049352846-4a222e784422?w=400&h=400&fit=crop',
    'Nuts Mix': 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400&h=400&fit=crop',
    'Dark Chocolate': 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop',
    'Pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop',
    'Spice Set': 'https://images.unsplash.com/photo-1506368249639-73a05d6f6488?w=400&h=400&fit=crop',
  }
  
  for (const product of products) {
    const imageUrl = productImages[product.name] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    
    await prisma.product.create({
      data: {
        ...product,
        image: imageUrl
      }
    })
  }

  console.log(`Created ${products.length} products`)
  console.log('Seed completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
