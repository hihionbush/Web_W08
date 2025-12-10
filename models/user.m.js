// models/user.m.js
import db from './db.js';
const TABLE_NAME = 'users';

export default {
  // Lấy tất cả user
  all: async () => {
    return await db(TABLE_NAME).select('*');
  },
  // Lấy user theo ID
  oneById: async (id) => {
    const user = await db(TABLE_NAME).select('*').where({ id }).first();
    return user;
  },
  // Lấy user theo Username (dùng khi đăng nhập)
  oneByUsername: async (username) => {
    const user = await db(TABLE_NAME).select('*').where({ username }).first();
    return user;
  },
  // Thêm user mới (dùng khi đăng ký)
  add: async (newUser) => {
    const [id] = await db(TABLE_NAME).insert(newUser).returning('id');
    return id;
  }
};
