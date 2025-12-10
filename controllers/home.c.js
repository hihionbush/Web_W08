// controllers/home.c.js
import categoryM from "../models/category.supabase.m.js";
import productM from "../models/product.supabase.m.js";


export const getAllProductsAndCategories = async (req, res) => {
    // Redirect trang chủ về trang 1 với phân trang
    const safePage = 1;
    const pageSize = 8;
    const { products, total } = await productM.allWithPagination(safePage, pageSize);
    const categories = await categoryM.all();
    const totalPages = Math.ceil(total / pageSize);
    res.render("product/productsWithPaging", {
        products,
        categories,
        currentPage: safePage,
        totalPages,
        enablePrev: false, // Trang 1 không có prev
        enableNext: safePage < totalPages
    });
};

// Phân trang server-side
export const getPaginatedProductsAndCategories = async (req, res) => {
    const safePage = Math.max(1, parseInt(req.params.page) || 1);
    const pageSize = 8;
    const { products, total } = await productM.allWithPagination(safePage, pageSize);
    const categories = await categoryM.all();
    const totalPages = Math.ceil(total / pageSize);
    res.render("product/productsWithPaging", {
        products,
        categories,
        currentPage: safePage,
        totalPages,
        enablePrev: safePage > 1,
        enableNext: safePage < totalPages
    });
};

// AJAX paging: render khung giao diện
export const getAjaxPage = async (req, res) => {
    const categories = await categoryM.all();
    res.render("product/productsAjaxPaging", { categories });
};

// AJAX paging: trả về dữ liệu JSON
export const postAjaxPage = async (req, res) => {
    let page = 1;
    if (req.body && req.body.page) {
        page = parseInt(req.body.page) || 1;
    }
    const pageSize = 8;
    const { products, total } = await productM.allWithPagination(page, pageSize);
    const totalPages = Math.ceil(total / pageSize);
    res.json({
        products,
        currentPage: page,
        totalPages
    });
};