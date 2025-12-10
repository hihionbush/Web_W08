// controllers/category.c.js
import categoryM from "../models/category.supabase.m.js";
import productM from "../models/product.supabase.m.js";

export const getAllProductsOfCategory = async (req, res) => {
    const category = req.params.category;
    const categories = await categoryM.all();
    
    // Đặt trạng thái 'current' cho danh mục hiện tại để highlight
    const currentCategory = categories.find(c => c.name === category);
    if (currentCategory) {
        currentCategory.current = true;
    }
    
    const products = await productM.allofCategory(category);
    res.render("product/products", { products, categories, category });
};