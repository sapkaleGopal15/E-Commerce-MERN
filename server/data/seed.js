import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB();

const products = [
  { name: 'Wireless Bluetooth Headphones', description: 'Premium noise-cancelling wireless headphones with 30hr battery', price: 89.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 50 },
  { name: 'Classic Leather Wallet', description: 'Handcrafted genuine leather bifold wallet', price: 49.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400', stock: 100 },
  { name: 'Programming Mastery Book', description: 'Learn modern JavaScript and React development', price: 34.99, category: 'Books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', stock: 75 },
  { name: 'Smart Home Speaker', description: 'Voice-controlled speaker with premium sound', price: 129.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=400', stock: 30 },
  { name: 'Yoga Mat Premium', description: 'Non-slip eco-friendly yoga mat 6mm thick', price: 29.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', stock: 80 },
  { name: 'Ceramic Coffee Set', description: 'Handmade ceramic mug and saucer set of 4', price: 44.99, category: 'Home', image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400', stock: 45 },
  { name: 'Mechanical Keyboard RGB', description: 'Gaming mechanical keyboard with cherry MX switches', price: 149.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400', stock: 25 },
  { name: 'Running Shoes Pro', description: 'Lightweight breathable running shoes for marathon', price: 119.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 60 },
  { name: 'Design Thinking Guide', description: 'Innovation and design methodology handbook', price: 24.99, category: 'Books', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400', stock: 90 },
  { name: 'Linen Cushion Cover', description: 'Set of 2 organic linen cushion covers', price: 19.99, category: 'Home', image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400', stock: 120 },
  { name: 'Portable Power Bank', description: '20000mAh fast charging power bank', price: 39.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400', stock: 100 },
  { name: 'Minimalist Watch', description: 'Slim stainless steel analog watch', price: 79.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 55 },
];

const seed = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(products);

    const adminExists = await User.findOne({ email: 'admin@store.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@store.com',
        password: 'admin123',
        role: 'admin',
      });
    }

    console.log('Seed data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seed();
