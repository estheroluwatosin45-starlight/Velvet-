import { useParams, Link } from "react-router-dom";
import { motion, useScroll } from "motion/react";
import { ArrowLeft, Share2, MessageCircle, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";
import { DatabaseBlog, DatabaseComment } from "../types";
import Markdown from "react-markdown";

export function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<DatabaseBlog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState<DatabaseComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    async function fetchPostData() {
      if (!slug) return;
      setLoading(true);
      setError(null);
      
      try {
        const { data: postData, error: fetchError } = await supabase
          .from('blogs')
          .select('*, author:users(*), category:categories(*)')
          .eq('slug', slug)
          .single();
          
        if (fetchError) throw fetchError;
          
        if (postData) {
          setPost(postData as DatabaseBlog);
          setLikes(postData.views || 0); // Using views as a stand-in for likes for now
          
          // Fetch comments
          const { data: commentsData } = await supabase
            .from('comments')
            .select('*, user:users(*)')
            .eq('blog_id', postData.id)
            .order('created_at', { ascending: false });
            
          if (commentsData) setComments(commentsData as DatabaseComment[]);

          if (postData.meta_title) {
            document.title = `${postData.meta_title} | VELVET Blog`;
          } else {
            document.title = `${postData.title} | VELVET Blog`;
          }
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    
    fetchPostData();
    window.scrollTo(0, 0);
  }, [slug]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !post) return;
    
    setSubmittingComment(true);
    // Ideally user is authenticated here...
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData.session?.user?.id;
    
    // Fallback ID or require active user
    if (!userId) {
      alert("You must be logged in to comment.");
      setSubmittingComment(false);
      return;
    }
    
    const { data: insertedComment, error } = await supabase
      .from('comments')
      .insert([{ blog_id: post.id, user_id: userId, comment: newComment }])
      .select('*, user:users(*)')
      .single();
      
    if (insertedComment) {
      setComments([insertedComment as DatabaseComment, ...comments]);
      setNewComment("");
    }
    setSubmittingComment(false);
  };

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-slate-500">Loading premium article...</div>;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Error loading post</h1>
        <p className="text-slate-500 mb-6 max-w-md">{error === "Failed to fetch" ? "Could not connect to the database. Please ensure your Supabase URL and Anon Key are correctly set in the environment variables." : error}</p>
        <Link to="/blog" className="text-brand-600 hover:underline">Back to Blog</Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-brand-600 hover:underline">Return to all articles</Link>
      </div>
    );
  }

  return (
    <article className="pb-20">
      {/* Header */}
      <header className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Link to="/blog" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors mb-8">
          <ArrowLeft size={16} className="mr-2" />
          Back to all articles
        </Link>

        <div className="flex items-center gap-4 mb-6">
          <span className="inline-flex py-1 px-3 rounded-full bg-brand-100 dark:bg-brand-900/30 text-xs font-bold text-brand-700 dark:text-brand-400 uppercase tracking-wider">
            {post.category?.name || "General"}
          </span>
          <span className="text-sm font-medium text-slate-500">
            {new Date(post.created_at).toLocaleDateString()}
          </span>
        </div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 dark:text-white leading-tight mb-8"
        >
          {post.title}
        </motion.h1>

        <div className="flex items-center justify-between py-6 border-y border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-4">
             <img src={post.author?.avatar_url || "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"} alt="" className="w-12 h-12 rounded-full bg-slate-200" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">{post.author?.full_name || "Unknown Author"}</h3>
              <p className="text-sm text-slate-500">Editor</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={handleLike} className={`p-2 rounded-full transition-colors flex items-center space-x-2 ${isLiked ? 'text-red-500' : 'text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'}`}>
              <Heart size={20} className={isLiked ? "fill-current" : ""} />
              <span className="text-sm font-medium">{likes}</span>
            </button>
            <button onClick={() => navigator.clipboard.writeText(window.location.href)} className="p-2 rounded-full text-slate-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors" title="Copy link">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl"
        >
          <img 
            src={post.featured_image || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80"} 
            alt={post.title} 
            className="w-full h-full object-cover" 
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg prose-slate dark:prose-invert prose-headings:font-display prose-headings:font-bold prose-p:leading-relaxed prose-a:text-brand-600 hover:prose-a:text-brand-500 max-w-none mb-16">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Discussion */}
        <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
            <MessageCircle className="text-brand-500" />
            Discussion ({comments.length})
          </h2>

          <form onSubmit={handleCommentSubmit} className="mb-12">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 shrink-0" />
              <div className="flex-1">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add to the discussion..." 
                  className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white resize-none"
                  rows={3}
                />
                <div className="mt-3 flex justify-end">
                  <button 
                    disabled={submittingComment || !newComment.trim()}
                    className="bg-brand-600 text-white font-bold py-2 px-6 rounded-xl hover:bg-brand-700 transition-colors disabled:opacity-50"
                  >
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          </form>

          <div className="space-y-6">
            {comments.map((c) => {
              const uName = c.user?.full_name || "Guest User";
              return (
                <div key={c.id} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center font-bold text-brand-600 dark:text-brand-400 shrink-0">
                    {c.user?.avatar_url ? <img src={c.user.avatar_url} alt="" className="w-full h-full rounded-full" /> : uName[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">{uName}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{new Date(c.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{c.comment}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
