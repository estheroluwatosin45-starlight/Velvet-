import { motion } from "motion/react";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { supabase } from "../supabase/client";

export function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setErrorMsg("");
    
    const { error } = await supabase.from("contact_messages").insert([
      { first_name: firstName, last_name: lastName, email, message }
    ]);
    
    if (error) {
      console.error(error);
      if (error.message === "Failed to fetch") {
        setErrorMsg("Could not connect to the database. Please ensure your Supabase URL and Anon Key are correctly set in the environment variables.");
      } else {
        setErrorMsg("Failed to send message. Please try again.");
      }
      setFormStatus("error");
    } else {
      setFormStatus("success");
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6"
        >
          Let's Start a <span className="text-gradient">Conversation</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 dark:text-slate-400"
        >
          Whether you have a question about our articles, want to collaborate, or simply want to say hello, we're here to listen.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="glass p-8 rounded-3xl flex items-start gap-4">
            <div className="p-3 bg-brand-100 dark:bg-brand-900/50 rounded-2xl text-brand-600 dark:text-brand-400">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Email Us</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-2">Our team will respond within 24 hours.</p>
              <a href="mailto:hello@velvet.com" className="text-brand-600 dark:text-brand-400 font-medium hover:underline">hello@velvet.com</a>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl flex items-start gap-4">
            <div className="p-3 bg-brand-100 dark:bg-brand-900/50 rounded-2xl text-brand-600 dark:text-brand-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Visit Studio</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-2">Come say hello at our HQ.</p>
              <p className="text-brand-600 dark:text-brand-400 font-medium">100 Future Ave, Innovation District</p>
            </div>
          </div>
          
          <div className="glass p-8 rounded-3xl flex items-start gap-4">
            <div className="p-3 bg-brand-100 dark:bg-brand-900/50 rounded-2xl text-brand-600 dark:text-brand-400">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Call Us</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-2">Mon-Fri from 8am to 5pm.</p>
              <p className="text-brand-600 dark:text-brand-400 font-medium">+1 (555) 000-0000</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-8 rounded-3xl"
        >
          {formStatus === "success" ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400">
                <Send className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">We'll get back to you as soon as possible.</p>
              <button onClick={() => setFormStatus("idle")} className="text-brand-600 font-medium hover:underline">Send another message</button>
            </div>
          ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            {formStatus === "error" && (
              <p className="text-red-500 mb-4 text-sm font-medium">{errorMsg || "Failed to send message. Please try again."}</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-slate-300">First Name</label>
                <input 
                  required
                  type="text" 
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all text-slate-900 dark:text-white"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Last Name</label>
                <input 
                  required
                  type="text" 
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all text-slate-900 dark:text-white"
                  placeholder="Doe"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Email Address</label>
              <input 
                required
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all text-slate-900 dark:text-white"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Message</label>
              <textarea 
                required
                rows={4}
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full bg-white/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all text-slate-900 dark:text-white resize-none"
                placeholder="How can we help you?"
              />
            </div>

            <button disabled={formStatus === "submitting"} className="w-full flex items-center justify-center rounded-xl bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-sm hover:bg-brand-500 focus-visible:outline transition-all hover:shadow-brand-500/25 hover:shadow-lg group disabled:opacity-70">
              {formStatus === "submitting" ? "Sending..." : "Send Message"}
              {formStatus === "idle" && <Send className="ml-2 w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
