import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { useBlogStore } from "../store/useBlogStore";

export function Blog() {
  const { posts, categories, loading, error, fetchPosts, fetchCategories } = useBlogStore();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, [fetchPosts, fetchCategories]);

  const publishedPosts = posts.filter(p => p.status === 'published');
  
  const filteredPosts = publishedPosts.filter(p => {
    const pCategory = p.category?.name || "General";
    const matchesCategory = activeCategory === "All" || pCategory === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-slate-500 text-center px-4">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Connection Error</h2>
        <p className="mb-4">{error === "Failed to fetch" ? "Could not connect to the database. Please ensure your Supabase URL and Anon Key are correctly set in the environment variables." : error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
      
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-slate-900 dark:text-white mb-4"
          >
            Insights & <span className="text-gradient">Ideas</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
             className="text-lg text-slate-600 dark:text-slate-400"
          >
            The latest thinking from our experts across technology, business, and design.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative w-full md:w-80"
        >
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..." 
            className="w-full glass-panel pl-10 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white placeholder-slate-400"
          />
        </motion.div>
      </div>

      {loading ? (
        <div className="min-h-[50vh] flex items-center justify-center text-slate-500">Loading articles...</div>
      ) : (
        <>
          {/* Categories */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <button 
              type="button"
              onClick={() => setActiveCategory("All")}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === "All" 
                  ? "bg-brand-600 text-white shadow-lg shadow-brand-500/25" 
                  : "glass-panel text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50"
              }`}
            >
              All Articles
            </button>
            {categories.map(cat => {
              const count = publishedPosts.filter(p => p.category?.name === cat.name).length;
              return (
                <button 
                  type="button"
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat.name 
                      ? "bg-brand-600 text-white shadow-lg shadow-brand-500/25" 
                      : "glass-panel text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {cat.name} <span className="ml-2 text-xs opacity-60">{count}</span>
                </button>
              );
            })}
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={post.id}
              >
                <Link to={`/blog/${post.slug}`} className="group block h-full">
                  <div className="glass p-4 rounded-3xl h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-brand-500/30 dark:hover:border-brand-400/30 flex flex-col">
                    <div className="relative h-56 w-full overflow-hidden rounded-2xl mb-6">
                      <img 
                        src={post.featured_image || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"} 
                        alt={post.title} 
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex py-1 px-3 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-xs font-bold text-brand-600 dark:text-brand-400 shadow-sm uppercase tracking-wider">
                          {post.category?.name || "General"}
                        </span>
                      </div>
                    </div>
                    <div className="px-2 flex-grow flex flex-col">
                      <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-3 space-x-3 font-medium">
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{Math.ceil(post.content.length / 1000)} min read</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-3 leading-tight">
                        {post.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 line-clamp-3 mb-6">
                        {post.excerpt}
                      </p>
                      
                      <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <img src={post.author?.avatar_url || "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"} alt="" className="w-8 h-8 rounded-full bg-slate-200" />
                            <span className="text-sm font-medium text-slate-900 dark:text-white">{post.author?.full_name || "Unknown Author"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
