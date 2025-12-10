// models/product.m.js
import { readData } from "./dbUtil.js";

export default {
    // Retrieve all products
    all: async () => {
        return await readData();
    },

    // Retrieve a single product by ID
    one: async (id) => {
        const products = await readData();
        const pId = Number(id);
        return products.find(product => product.id === pId);
    },

    // Retrieve all products of a specific category
    allofCategory: async (category) => {
        const products = await readData();
        return products.filter(product => product.category === category);
    },

    // Lấy sản phẩm với phân trang
    allWithPagination: async (page = 1, pageSize = 8) => {
        const products = await readData();
        const total = products.length;
        const offset = (page - 1) * pageSize;
        const pagedProducts = products.slice(offset, offset + pageSize);
        return {
            products: pagedProducts,
            currentPage: page,
            pageSize,
            total
        };
    }
};