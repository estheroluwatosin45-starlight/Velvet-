import { create } from 'zustand';
import { supabase } from '../supabase/client';
import { DatabaseBlog, DatabaseCategory } from '../types';

interface BlogState {
  posts: DatabaseBlog[];
  categories: DatabaseCategory[];
  loading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  addPost: (post: Omit<DatabaseBlog, 'id' | 'created_at' | 'updated_at' | 'views'>) => Promise<void>;
  updatePost: (id: string, post: Partial<DatabaseBlog>) => Promise<void>;
  deletePost: (id: string) => Promise<void>;
  addCategory: (name: string) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
}

export const useBlogStore = create<BlogState>((set, get) => ({
  posts: [],
  categories: [],
  loading: false,
  error: null,
  
  fetchPosts: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select(`
          *,
          category:categories(*),
          author:users(*)
        `)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      set({ posts: data as DatabaseBlog[], loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  fetchCategories: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');
        
      if (error) throw error;
      set({ categories: data as DatabaseCategory[], loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  addPost: async (post) => {
    set({ loading: true, error: null });
    try {
      const { error } = await supabase.from('blogs').insert([post]);
      if (error) throw error;
      await get().fetchPosts();
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  updatePost: async (id, post) => {
    set({ loading: true, error: null });
    try {
      const { error } = await supabase.from('blogs').update(post).eq('id', id);
      if (error) throw error;
      await get().fetchPosts();
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  deletePost: async (id) => {
    set({ loading: true, error: null });
    try {
      const { error } = await supabase.from('blogs').delete().eq('id', id);
      if (error) throw error;
      await get().fetchPosts();
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  addCategory: async (name) => {
    set({ loading: true, error: null });
    try {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const { error } = await supabase.from('categories').insert([{ name, slug }]);
      if (error) throw error;
      await get().fetchCategories();
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  deleteCategory: async (id) => {
    set({ loading: true, error: null });
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) throw error;
      await get().fetchCategories();
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
