import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// GET /api/products — list all products with optional category filter & sorting
router.get('/', async (req, res) => {
  try {
    const { category, sort } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOptions = {};
    if (sort === 'low') {
      sortOptions.price = 1;
    } else if (sort === 'high') {
      sortOptions.price = -1;
    } else if (sort === 'rating') {
      sortOptions.rating = -1;
    } else {
      // Default: sort by newest created
      sortOptions.createdAt = -1;
    }

    const products = await Product.find(query).sort(sortOptions);
    res.json(products);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Failed to retrieve products from database.' });
  }
});

// GET /api/products/:id — single product detail
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    res.json(product);
  } catch (err) {
    if (err.kind === 'ObjectId') {
      return res.status(400).json({ error: 'Invalid product ID format.' });
    }
    res.status(500).json({ error: 'Server error while fetching product.' });
  }
});

export default router;
