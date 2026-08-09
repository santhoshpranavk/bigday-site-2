import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';
import Product, { productCategories } from '../models/Product.js';
import Order, { orderStatuses } from '../models/Order.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'bigday_wedding_secret_jwt_key_2026_change_in_production';

// POST /api/admin/login — Admin authentication
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const admin = await AdminUser.findOne({ username: username.trim() });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid admin credentials.' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid admin credentials.' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, username: admin.username });
  } catch (err) {
    console.error('Error during admin login:', err);
    res.status(500).json({ error: 'Server authentication failed.' });
  }
});

// Protected routes below
router.use(authMiddleware);

// GET /api/admin/me — Verify JWT token
router.get('/me', (req, res) => {
  res.json({ username: req.admin.username });
});

// GET /api/admin/stats — Dashboard summary statistics
router.get('/stats', async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const lowStockCount = await Product.countDocuments({ stock: false });

    const revenueResult = await Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, totalRevenue: { $sum: '$total' } } }
    ]);

    const revenue = revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    res.json({
      totalProducts,
      totalOrders,
      revenue,
      lowStockCount
    });
  } catch (err) {
    console.error('Error fetching admin stats:', err);
    res.status(500).json({ error: 'Failed to retrieve admin dashboard stats.' });
  }
});

// POST /api/admin/products — Create new product
router.post('/products', async (req, res) => {
  try {
    const { name, category, price, mrp, colors, stock, badge, description } = req.body;

    if (!name || !category || price === undefined) {
      return res.status(400).json({ error: 'Product name, category, and price are required.' });
    }

    if (!productCategories.includes(category)) {
      return res.status(400).json({ error: `Invalid category. Must be one of: ${productCategories.join(', ')}` });
    }

    const newProduct = await Product.create({
      name: name.trim(),
      category,
      price: Math.max(0, parseInt(price, 10) || 0),
      mrp: mrp ? Math.max(0, parseInt(mrp, 10)) : null,
      colors: Array.isArray(colors) && colors.length === 2 ? colors : ['#9C5C68', '#B08D57'],
      stock: stock !== undefined ? Boolean(stock) : true,
      badge: badge || null,
      description: description ? description.trim() : ''
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(400).json({ error: err.message || 'Failed to create product.' });
  }
});

// PUT /api/admin/products/:id — Update existing product
router.put('/products/:id', async (req, res) => {
  try {
    const { name, category, price, mrp, colors, stock, badge, description } = req.body;

    const existingProduct = await Product.findById(req.params.id);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    if (category && !productCategories.includes(category)) {
      return res.status(400).json({ error: `Invalid category. Must be one of: ${productCategories.join(', ')}` });
    }

    if (name) existingProduct.name = name.trim();
    if (category) existingProduct.category = category;
    if (price !== undefined) existingProduct.price = Math.max(0, parseInt(price, 10) || 0);
    existingProduct.mrp = mrp ? Math.max(0, parseInt(mrp, 10)) : null;
    if (Array.isArray(colors) && colors.length === 2) existingProduct.colors = colors;
    if (stock !== undefined) existingProduct.stock = Boolean(stock);
    existingProduct.badge = badge || null;
    if (description !== undefined) existingProduct.description = description.trim();

    await existingProduct.save();
    res.json(existingProduct);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(400).json({ error: err.message || 'Failed to update product.' });
  }
});

// DELETE /api/admin/products/:id — Delete product
router.delete('/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    res.json({ message: 'Product deleted successfully.', id: req.params.id });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ error: 'Failed to delete product.' });
  }
});

// GET /api/admin/orders — List all orders (newest first)
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ placedAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Error fetching admin orders:', err);
    res.status(500).json({ error: 'Failed to fetch orders list.' });
  }
});

// PATCH /api/admin/orders/:id/status — Update order status
router.patch('/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status || !orderStatuses.includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${orderStatuses.join(', ')}` });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    order.status = status;
    await order.save();

    res.json(order);
  } catch (err) {
    console.error('Error updating order status:', err);
    res.status(500).json({ error: 'Failed to update order status.' });
  }
});

export default router;
