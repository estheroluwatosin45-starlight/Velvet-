export interface DatabaseUser {
  id: string;
  full_name: string;
  email: string;
  avatar_url: string;
  role: string | 'admin' | 'user';
  created_at: string;
}

export interface DatabaseCategory {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface DatabaseBlog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  category_id: string;
  author_id: string;
  status: string | 'published' | 'draft';
  tags: string[];
  views: number;
  meta_title?: string;
  meta_description?: string;
  created_at: string;
  updated_at: string;
  
  // Joins
  author?: DatabaseUser;
  category?: DatabaseCategory;
}

export interface DatabaseComment {
  id: string;
  blog_id: string;
  user_id: string;
  comment: string;
  created_at: string;
  
  // Joins
  user?: DatabaseUser;
}

// Keeping the UI-compatible interfaces where helpful, but transitioning mostly to DatabaseBlog
export interface Author {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  date: string;
  readTime: string;
  imageUrl: string;
  status?: string;
  
  featured?: boolean;
  trending?: boolean;
  editorsPick?: boolean;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Category {
  id: string;
  name: string;
  count?: number;
}
