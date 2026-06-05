import { useState, useEffect } from "react";
import { Database, Key, Check } from "lucide-react";

export function SetupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [anonKey, setAnonKey] = useState("");
  const [status, setStatus] = useState<"idle" | "saved">("idle");
  
  useEffect(() => {
    const envUrl = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SUPABASE_URL : undefined;
    const localUrl = localStorage.getItem("VITE_SUPABASE_URL");
    const localKey = localStorage.getItem("VITE_SUPABASE_ANON_KEY");
    
    if (localUrl) setUrl(localUrl);
    if (localKey) setAnonKey(localKey);

    if (!envUrl && !localUrl) {
      setIsOpen(true);
    }
  }, []);

  const handleSave = () => {
    if (url && anonKey) {
      localStorage.setItem("VITE_SUPABASE_URL", url.trim());
      localStorage.setItem("VITE_SUPABASE_ANON_KEY", anonKey.trim());
      setStatus("saved");
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  const handleClear = () => {
    localStorage.removeItem("VITE_SUPABASE_URL");
    localStorage.removeItem("VITE_SUPABASE_ANON_KEY");
    window.location.reload();
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-slate-900/80 dark:bg-slate-800/80 backdrop-blur-md text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all z-50 flex items-center justify-center group"
        title="Database Settings"
      >
        <Database size={22} className={localStorage.getItem("VITE_SUPABASE_URL") ? "text-brand-400" : "text-white"} />
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-lg w-full shadow-2xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Database className="text-brand-500" />
              Database Connection
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">
              VELVET uses Supabase for content. Enter your project keys to connect.
            </p>
          </div>
          {localStorage.getItem("VITE_SUPABASE_URL") && (
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
              ✕
            </button>
          )}
        </div>
        
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-900 dark:text-slate-300 flex items-center gap-2">
               Project URL
            </label>
            <input 
              type="text" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://your-project.supabase.co"
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-900 dark:text-slate-300 flex items-center gap-2">
              <Key size={16} /> Anon Key
            </label>
            <input 
              type="password" 
              value={anonKey}
              onChange={(e) => setAnonKey(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-900 dark:text-white"
            />
          </div>
          
          <div className="pt-4 flex gap-3">
            <button 
              onClick={handleSave}
              disabled={!url || !anonKey || status === "saved"}
              className="flex-1 bg-brand-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-700 transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {status === "saved" ? <><Check size={18} /> Saved</> : "Connect to Database"}
            </button>
            {localStorage.getItem("VITE_SUPABASE_URL") && (
              <button 
                onClick={handleClear}
                className="px-6 py-3 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 font-bold transition-colors"
                title="Disconnect"
              >
                Disconnect
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
