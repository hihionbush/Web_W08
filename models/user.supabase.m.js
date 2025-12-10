// models/user.supabase.m.js
// User model using Supabase
import { supabase } from '../config/supabase.js';

const TABLE_NAME = 'users';

export default {
  // Lấy tất cả user
  all: async () => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*');
    
    if (error) throw error;
    return data;
  },

  // Lấy user theo ID
  oneById: async (id) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Lấy user theo Username (dùng khi đăng nhập)
  oneByUsername: async (username) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('username', username)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') return null; // Not found
      throw error;
    }
    return data;
  },

  // Thêm user mới (dùng khi đăng ký)
  add: async (newUser) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([newUser])
      .select()
      .single();
    
    if (error) throw error;
    return data.id;
  }
};
