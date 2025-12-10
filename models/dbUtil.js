// models/dbUtil.js
import fs from 'fs/promises';
import path from 'path';

// Define the path to the JSON data file
const dbFilePath = path.join(process.cwd(), 'assets', 'data.json');

// Function to read data from the JSON file
const readData = async () => {
    try {
        const jsonData = await fs.readFile(dbFilePath, 'utf8');
        const data = JSON.parse(jsonData);
        
        // Kiểm tra nếu dữ liệu không phải là mảng, trả về mảng rỗng
        if (!Array.isArray(data)) {
            console.error("Cảnh báo: data.json không phải là một mảng. Trả về mảng rỗng.");
            return [];
        }
        return data;
        
    } catch (error) {
        // Xử lý lỗi đọc file (ví dụ: file không tồn tại hoặc lỗi cú pháp JSON)
        if (error.code !== 'ENOENT') { 
            console.error("Lỗi đọc/phân tích cú pháp data.json:", error.message);
        }
        return []; // Luôn trả về mảng rỗng nếu có lỗi
    }
};

// Function to write data to the JSON file
const writeData = async (data) => { // DÒNG NÀY PHẢI ĐÚNG CÚ PHÁP
    await fs.writeFile(dbFilePath, JSON.stringify(data, null, 2));
};

// Export the functions for use in other modules
export { readData, writeData };