import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

// Helper to generate human readable order ID (e.g. BD202608097491)
const generateOrderId = () => {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `BD${dateStr}${randomDigits}`;
};

// POST /api/orders — Create new customer order
router.post('/', async (req, res) => {
  try {
    const { customerName, phone, city, address, deliveryDate, items } = req.body;

    if (!customerName || !phone || !city || !address || !deliveryDate) {
      return res.status(400).json({ error: 'All customer contact and delivery fields are required.' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one product item.' });
    }

    // Calculate order total in whole rupees
    let total = 0;
    const sanitizedItems = items.map((item) => {
      const itemQty = Math.max(1, parseInt(item.qty, 10) || 1);
      const itemPrice = Math.max(0, parseInt(item.price, 10) || 0);
      total += itemQty * itemPrice;
      return {
        productId: item.productId,
        name: item.name,
        qty: itemQty,
        price: itemPrice
      };
    });

    let orderId = generateOrderId();
    // Ensure uniqueness
    let existing = await Order.findOne({ orderId });
    while (existing) {
      orderId = generateOrderId();
      existing = await Order.findOne({ orderId });
    }

    const order = await Order.create({
      orderId,
      customerName,
      phone,
      city,
      address,
      deliveryDate,
      items: sanitizedItems,
      total,
      status: 'New'
    });

    res.status(201).json(order);
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: err.message || 'Failed to place order.' });
  }
});

export default router;
