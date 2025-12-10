// models/product.supabase.m.js
// Product model using Supabase
import { supabase } from '../config/supabase.js';

const TABLE_NAME = 'products';

export default {
  // Retrieve all products
  all: async () => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Retrieve a single product by ID
  one: async (id) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Retrieve all products of a specific category
  allofCategory: async (category) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('category', category)
      .order('id', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Lấy sản phẩm với phân trang
  allWithPagination: async (page = 1, pageSize = 8) => {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    // Get total count
    const { count } = await supabase
      .from(TABLE_NAME)
      .select('*', { count: 'exact', head: true });

    // Get paginated data
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .order('id', { ascending: true })
      .range(from, to);
    
    if (error) throw error;

    return {
      products: data,
      currentPage: page,
      pageSize,
      total: count
    };
  }
};
