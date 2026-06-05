import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { LayoutDashboard, FileText, PlusCircle, Users, Settings, LogOut, Trash2, Lock, Mail, Bookmark, Check, X } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";
import { supabase } from "../supabase/client";
import { useAuthStore } from "../store/useAuthStore";
import { useBlogStore } from "../store/useBlogStore";
import { DatabaseUser } from "../types";

export function Admin() {
  const navigate = useNavigate();
  const { user, session, loading: authLoading, signOut } = useAuthStore();
  
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  
  // Settings
  const [siteName, setSiteName] = useState("VELVET Blog");
  const [supportEmail, setSupportEmail] = useState("support@velvet.com");
  const [colorTheme, setColorTheme] = useState(() => localStorage.getItem("velvet_color_theme") || "orange");

  const { posts, categories, fetchPosts, fetchCategories, addPost, deletePost, addCategory, deleteCategory } = useBlogStore();

  // Create post state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category_id, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("published");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Users state
  const [usersList, setUsersList] = useState<DatabaseUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const isAdmin = user && usersList.find(u => u.id === user.id)?.role === 'admin';

  useEffect(() => {
    if (user) {
      fetchPosts();
      fetchCategories();
      fetchUsers();
    }
  }, [user, fetchPosts, fetchCategories]);

  useEffect(() => {
    if (categories.length > 0 && !category_id) {
      setCategoryId(categories[0].id);
    }
  }, [categories, category_id]);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    const { data } = await supabase.from('users').select('*');
    if (data) setUsersList(data as DatabaseUser[]);
    setLoadingUsers(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });
    
    if (error) {
      if (error.message === "Failed to fetch") {
        alert("Could not connect to the database. Please ensure your Supabase URL and Anon Key are correctly set in the environment variables.");
      } else {
        alert(error.message);
      }
    }
    setIsLoggingIn(false);
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  const handleCreate = async (postStatus: string) => {
    if(!title || !content || !category_id) {
      alert("Title, Content, and Category are required.");
      return;
    }
    setIsSaving(true);
    
    await addPost({
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      category_id,
      author_id: user!.id,
      featured_image: imageUrl || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      excerpt: excerpt || content.substring(0, 100).replace(/<[^>]+>/g, '') + "...",
      content,
      status: postStatus,
      meta_title: metaTitle,
      meta_description: metaDescription
    });
    
    setTitle("");
    setSlug("");
    if (categories.length > 0) setCategoryId(categories[0].id);
    setImageUrl("");
    setExcerpt("");
    setContent("");
    setMetaTitle("");
    setMetaDescription("");
    setActiveTab("posts");
    setIsSaving(false);
  };

  const sidebarLinks = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "posts", icon: FileText, label: "All Posts" },
    { id: "create", icon: PlusCircle, label: "Create Post" },
    { id: "categories", icon: Bookmark, label: "Categories" },
    { id: "users", icon: Users, label: "Users" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-12 px-4 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-3xl"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-brand-600 dark:text-brand-400">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-2">Admin Login</h1>
            <p className="text-slate-500 dark:text-slate-400">Sign in to access the dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input 
                  type="email" 
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  className="w-full bg-white/50 dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
                  placeholder="admin@velvet.com"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input 
                  type="password" 
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  className="w-full bg-white/50 dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            <button type="submit" disabled={isLoggingIn} className="w-full bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-brand-500/25 mt-2">
              {isLoggingIn ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh] py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="glass p-6 rounded-3xl sticky top-24">
            <div className="flex items-center justify-between mb-8 px-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold text-xl">V</div>
                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white leading-tight">Admin OS</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                </div>
              </div>
            </div>

            <nav className="space-y-2 mb-8">
              {sidebarLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => setActiveTab(link.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                      isActive 
                        ? "bg-brand-600 text-white shadow-md shadow-brand-500/20" 
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <link.icon className="w-5 h-5" />
                    {link.label}
                  </button>
                )
              })}
            </nav>

            <button 
              type="button"
              onClick={handleLogout}
              className="w-full flex flex-row items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all text-sm font-medium mt-auto border-t border-slate-200 dark:border-slate-800 pt-6"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-8">System Overview</h1>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {[
                    { label: "Active Posts", value: posts.length.toString(), color: "text-blue-500" },
                    { label: "Categories", value: categories.length.toString(), color: "text-green-500" },
                    { label: "Total Views", value: posts.reduce((acc, p) => acc + (p.views || 0), 0).toString(), color: "text-green-500" },
                    { label: "Registered Users", value: usersList.length.toString(), color: "text-green-500" },
                  ].map((stat, i) => (
                    <div key={i} className="glass p-6 rounded-3xl">
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">{stat.label}</p>
                      <div className="flex items-end justify-between">
                        <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="glass p-8 rounded-3xl">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Posts</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
                          <th className="pb-4 font-semibold">Title</th>
                          <th className="pb-4 font-semibold">Date</th>
                          <th className="pb-4 font-semibold text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {posts.slice(0, 5).map((post) => (
                          <tr key={post.id} className="border-b border-slate-100 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                            <td className="py-4 text-sm font-medium text-slate-900 dark:text-white">{post.title}</td>
                            <td className="py-4 text-sm text-slate-600 dark:text-slate-400">{new Date(post.created_at).toLocaleDateString()}</td>
                            <td className="py-4 text-sm text-right flex justify-end">
                              <span className={`px-3 py-1 rounded-full font-medium inline-block ${post.status === 'published' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' : 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400'}`}>
                                {post.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {posts.length === 0 && (
                          <tr><td colSpan={3} className="text-center py-4 text-slate-500">No posts yet.</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "posts" && (
              <div className="glass p-8 rounded-3xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">All Posts ({posts.length})</h3>
                  <button type="button" onClick={() => setActiveTab("create")} className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">Add New</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400">
                        <th className="pb-4 font-semibold">Title</th>
                        <th className="pb-4 font-semibold">Category</th>
                        <th className="pb-4 font-semibold">Status</th>
                        <th className="pb-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posts.map((post) => (
                        <tr key={post.id} className="border-b border-slate-100 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                          <td className="py-4 text-sm font-medium text-slate-900 dark:text-white max-w-[200px] truncate">{post.title}</td>
                          <td className="py-4 text-sm text-slate-600 dark:text-slate-400">{post.category?.name || "None"}</td>
                          <td className="py-4 text-sm text-slate-600 dark:text-slate-400">{post.status}</td>
                          <td className="py-4 text-sm text-right flex justify-end">
                            <button 
                              type="button"
                              onClick={() => {
                                if(confirm("Are you sure?")) deletePost(post.id);
                              }}
                              className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 p-2 rounded-lg transition-colors"
                              title="Delete Post"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {posts.length === 0 && (
                        <tr><td colSpan={4} className="text-center py-4 text-slate-500">No posts yet.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === "create" && (
              <div className="glass p-8 rounded-3xl max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Create New Post</h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Post Title</label>
                    <input 
                      type="text" 
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
                      placeholder="Enter a catchy title..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Category</label>
                      <select 
                        value={category_id}
                        onChange={e => setCategoryId(e.target.value)}
                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
                      >
                        <option value="" disabled>Select category...</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                     <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Featured Image URL</label>
                      <input 
                        type="text" 
                        value={imageUrl}
                        onChange={e => setImageUrl(e.target.value)}
                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white" 
                        placeholder="https://images.unsplash.com/..." 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Content (HTML)</label>
                    <textarea 
                      rows={12}
                      value={content}
                      onChange={e => setContent(e.target.value)}
                      className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white resize-y font-mono text-sm leading-relaxed"
                      placeholder="<p>Write your HTML content here...</p>"
                    />
                  </div>
                  <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">SEO Settings</h3>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Meta Title</label>
                      <input 
                        type="text" 
                        value={metaTitle}
                        onChange={e => setMetaTitle(e.target.value)}
                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
                        placeholder="Optimized title for search engines (optional)"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Meta Description</label>
                      <textarea 
                        rows={3}
                        value={metaDescription}
                        onChange={e => setMetaDescription(e.target.value)}
                        className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white resize-none"
                        placeholder="Brief summary for search engines (optional)"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button 
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleCreate('published')}
                      className="flex-1 rounded-xl bg-brand-600 px-6 py-4 text-sm font-semibold text-white hover:bg-brand-500 transition-colors disabled:opacity-50"
                    >
                      Publish
                    </button>
                    <button 
                      type="button" 
                      disabled={isSaving}
                      onClick={() => handleCreate('draft')}
                      className="flex-1 rounded-xl bg-slate-200 dark:bg-slate-800 px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      Save Draft
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "categories" && (
              <div className="glass p-8 rounded-3xl max-w-2xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Categories</h3>
                  <button type="button" onClick={() => {
                    const name = prompt("Enter new category name:");
                    if (name && name.trim()) {
                      addCategory(name.trim());
                    }
                  }} className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">Add Category</button>
                </div>
                <div className="space-y-4">
                  {categories.map((cat) => (
                    <div key={cat.id} className="flex flex-row items-center justify-between p-4 glass-panel rounded-2xl">
                       <span className="font-semibold text-slate-900 dark:text-white">{cat.name}</span>
                       <div className="flex items-center space-x-4">
                          <button 
                            type="button"
                            onClick={() => {
                              if(confirm("Are you sure?")) deleteCategory(cat.id);
                            }}
                            className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 p-2 rounded-lg transition-colors"
                            title="Delete Category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                  ))}
                  {categories.length === 0 && (
                    <p className="text-slate-500 dark:text-slate-400 p-4 text-center">No categories found.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div className="glass p-8 rounded-3xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">User Management</h3>
                </div>
                {loadingUsers ? <p>Loading users...</p> : (
                  <div className="space-y-4">
                    {usersList.map((u) => (
                      <div key={u.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 glass-panel rounded-2xl">
                        <div className="flex items-center gap-4 mb-4 sm:mb-0">
                          <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/50 rounded-full flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold shrink-0 overflow-hidden">
                            {u.avatar_url ? <img src={u.avatar_url} alt="" className="w-full h-full object-cover"/> : (u.full_name?.[0] || "U")}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">{u.full_name || "No name"}</h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{u.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                          <span className="px-3 py-1 bg-white/50 dark:bg-black/50 text-slate-600 dark:text-slate-300 rounded-full text-xs font-semibold uppercase border border-slate-200 dark:border-white/10">{u.role}</span>
                        </div>
                      </div>
                    ))}
                    {usersList.length === 0 && <p className="text-slate-500 text-center">No users.</p>}
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="glass p-8 rounded-3xl max-w-3xl">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">System Settings</h2>
                <div className="space-y-4 border-b border-slate-200 dark:border-white/10 pb-8">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Appearance</h3>
                  <div className="space-y-2 max-w-sm">
                    <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Color Theme</label>
                    <select value={colorTheme} onChange={e => {
                      setColorTheme(e.target.value);
                      localStorage.setItem("velvet_color_theme", e.target.value);
                      document.documentElement.setAttribute('data-theme', e.target.value);
                    }} className="w-full bg-white/50 dark:bg-black/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white appearance-none">
                      <option value="orange">Orange (Default)</option>
                      <option value="green">Green</option>
                      <option value="blue">Blue</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
