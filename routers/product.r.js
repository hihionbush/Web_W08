// routers/product.r.js
import express from 'express';
import { getProductById } from '../controllers/product.c.js';

const router = express.Router();

// Route to get a single product by ID (/products/:id)
router.get('/:id', getProductById);

export default router;