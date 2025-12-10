// models/category.m.js
import { readData } from "./dbUtil.js";

export default {
    // Retrieve all categories
    all: async () => {
        const data = await readData();
        // Lấy danh sách tên danh mục không trùng lặp
        const arrNames = [...new Set(data.map(item => item.category))];
        // Chuyển đổi thành mảng object { name: "..." }
        const categories = arrNames.map(name => ({ name }));
        return categories;
    }
};