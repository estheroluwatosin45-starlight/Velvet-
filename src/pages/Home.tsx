import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { useBlogStore } from "../store/useBlogStore";
import { supabase } from "../supabase/client";

export function Home() {
  const { posts, loading, error, fetchPosts } = useBlogStore();
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [emailStr, setEmailStr] = useState("");
  
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribeError("");
    if (emailStr) {
      const { error: insertError } = await supabase.from("newsletter_subscribers").insert([{ email: emailStr }]);
      if (insertError) {
        if (insertError.message === "Failed to fetch") {
          setSubscribeError("Could not connect to the database. Please check environment variables.");
        } else {
          setSubscribeError("Subscription failed, please try again.");
        }
      } else {
        setSubscribed(true);
        setEmailStr("");
      }
    }
  };

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-slate-500 text-center px-4">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Connection Error</h2>
        <p className="mb-4">{error === "Failed to fetch" ? "Could not connect to the database. Please ensure your Supabase URL and Anon Key are correctly set in the environment variables." : error}</p>
      </div>
    );
  }

  if (loading) {
    return <div className="min-h-[50vh] flex items-center justify-center text-slate-500">Loading premium content...</div>;
  }

  const heroPost = posts.find(p => p.status === 'published') || posts[0];
  const editorsPicks = posts.filter(p => p.status === 'published').slice(0, 3);
  const trendingPosts = posts.filter(p => p.status === 'published').slice(0, 4);
  const latestNews = posts.filter(p => p.status === 'published').sort((a,b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 4);

  if (!heroPost) {
    return <div className="min-h-[50vh] flex items-center justify-center text-slate-500 text-xl font-medium">No posts available yet. Check back soon.</div>;
  }

  return (
    <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Top Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Hero Card (spanning 8 cols) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 group"
        >
          <div className="relative h-[500px] w-full overflow-hidden rounded-3xl glass">
            {/* Background Image / Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-950 to-brand-900">
              <img 
                src={heroPost.featured_image || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"} 
                alt="Hero" 
                className="w-full h-full object-cover opacity-40 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            </div>

            {/* Content Array */}
            <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end">
              <span className="inline-flex items-center rounded-full bg-brand-600/90 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white mb-6 w-max">
                Featured
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight max-w-2xl">
                {heroPost.title}
              </h1>
              <p className="text-lg text-slate-200 mb-8 max-w-xl">
                {heroPost.excerpt}
              </p>
              <Link 
                to={`/blog/${heroPost.slug}`}
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white/90 backdrop-blur-sm px-8 text-sm font-semibold text-brand-950 hover:bg-white transition-colors w-max group/btn"
              >
                Read Full Story 
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Trending Now Sidebar (spanning 4 cols) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-4"
        >
          <div className="glass p-8 rounded-3xl h-full flex flex-col">
            <h2 className="text-sm font-bold tracking-widest text-slate-900 dark:text-white uppercase mb-6 flex items-center">
              Trending Now
            </h2>
            <div className="space-y-6 flex-grow">
              {trendingPosts.map((post) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className="group flex gap-4 items-start">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <img 
                      src={post.featured_image || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"} 
                      alt={post.title} 
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2 text-sm leading-tight mb-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">
                      {post.category?.name || "General"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Editor's Pick & Latest News Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Editor's Pick */}
        <div className="lg:col-span-8">
           <div className="flex items-center mb-6">
              <div className="w-1 h-5 bg-brand-600 rounded-full mr-3" />
              <h2 className="text-sm font-bold tracking-widest text-slate-900 dark:text-white uppercase">Editor's Pick</h2>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {editorsPicks.map((post, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  key={post.id}
                >
                  <Link to={`/blog/${post.slug}`} className="group block h-full">
                    <div className="glass-panel p-3 rounded-3xl h-full transition-all duration-300 hover:shadow-xl hover:border-brand-500/30 dark:hover:border-brand-400/30">
                      <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-4">
                        <img 
                          src={post.featured_image || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"} 
                          alt={post.title} 
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                      <div className="px-1">
                        <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-2 block">
                          {post.category?.name || "General"}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2 mb-2 leading-tight">
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Latest News Sidebar */}
        <div className="lg:col-span-4">
          <div className="glass p-8 rounded-3xl h-full">
             <h2 className="text-sm font-bold tracking-widest text-slate-900 dark:text-white uppercase mb-6 flex items-center">
                Latest News
             </h2>
             <div className="flex flex-col gap-6">
                {latestNews.map((news, i) => (
                  <Link key={news.id} to={`/blog/${news.slug}`} className="group cursor-pointer block">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-2 text-sm leading-tight">
                      {news.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center">
                      <Clock className="w-3 h-3 mr-1" /> {new Date(news.created_at).toLocaleDateString()}
                    </p>
                    {i !== latestNews.length - 1 && (
                      <div className="h-px w-full bg-slate-200 dark:bg-slate-800 mt-6" />
                    )}
                  </Link>
                ))}
                
                <Link to="/blog" className="text-sm font-semibold text-brand-600 dark:text-brand-400 flex items-center hover:underline mt-4">
                  View All News <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
             </div>
          </div>
        </div>

      </div>

      {/* Newsletter Section */}
      <div className="glass p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden mt-12 bg-gradient-to-br from-brand-900 to-black">
         <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
               {subscribed ? "Welcome to VELVET" : "Subscribe to VELVET"}
            </h2>
            <p className="text-brand-100 mb-8">
               {subscribed 
                 ? "Thank you for subscribing! Keep an eye on your inbox for our latest insights." 
                 : "Get the latest premium insights delivered directly to your inbox every week."}
            </p>
            {!subscribed && (
              <form 
                onSubmit={handleSubscribe} 
                className="flex flex-col gap-3"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="email" 
                    value={emailStr}
                    onChange={(e) => setEmailStr(e.target.value)}
                    placeholder="Your email address" 
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-400" 
                    required 
                  />
                  <button 
                    type="submit" 
                    className="bg-white text-brand-900 font-bold px-8 py-3 rounded-xl hover:bg-brand-50 transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
                {subscribeError && (
                  <p className="text-red-300 text-sm mt-2 text-left bg-red-950/50 p-3 rounded-xl inline-block max-w-full">
                    {subscribeError}
                  </p>
                )}
              </form>
            )}
         </div>
      </div>

    </div>
  );
}
