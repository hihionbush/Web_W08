// models/category.supabase.m.js
// Category model using Supabase
import { supabase } from '../config/supabase.js';

const TABLE_NAME = 'categories';

export default {
  // Retrieve all categories
  all: async () => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .order('id', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Retrieve a single category by ID
  one: async (id) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Add a new category
  add: async (newCategory) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .insert([newCategory])
      .select()
      .single();
    
    if (error) throw error;
    return data.id;
  },

  // Update a category
  update: async (id, updatedCategory) => {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .update(updatedCategory)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete a category
  delete: async (id) => {
    const { error } = await supabase
      .from(TABLE_NAME)
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }
};
