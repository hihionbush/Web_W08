// routers/category.r.js
import { getAllProductsOfCategory } from "../controllers/category.c.js";
import express from 'express';
const router = express.Router();

// Route for products by category (/categories/:category)
router.get('/:category', getAllProductsOfCategory);

export default router;