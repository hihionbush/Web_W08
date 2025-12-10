// routers/home.r.js
import { getAllProductsAndCategories, getPaginatedProductsAndCategories, getAjaxPage, postAjaxPage } from "../controllers/home.c.js";
import express from 'express';
const router = express.Router();

// Route for home page (/)


// AJAX paging routes (đặt trước route /:page để tránh xung đột)
router.get('/ajax', getAjaxPage);
router.post('/ajax', express.json(), postAjaxPage);

// Route for home page (/)
router.get('/', getAllProductsAndCategories);

// Route for pagination (/:page)
router.get('/:page', getPaginatedProductsAndCategories);

export default router;