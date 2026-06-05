import { motion } from "motion/react";

export function About() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-20">
      {/* Hero */}
      <div className="text-center py-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-display font-bold text-slate-900 dark:text-white mb-6"
        >
          Defining the <span className="text-gradient">Future</span> of Digital Publishing
        </motion.h1>
      </div>

      {/* Story */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-8 md:p-12 mb-16"
      >
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Our Story</h2>
        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
          <p className="mb-4">
            Founded in 2026, VELVET was born from a simple idea: that reading on the web should feel as luxurious and uninterrupted as holding a premium magazine. We grew tired of cluttered interfaces, intrusive ads, and sensationalist headlines.
          </p>
          <p>
            We set out to build a calm, beautiful space where big ideas could breathe. Today, our team of dedicated writers, designers, and thinkers curates the most impactful stories in technology, business, and lifestyle, presenting them in an interface that respects your attention.
          </p>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-3xl"
        >
          <div className="w-12 h-12 bg-brand-100 dark:bg-brand-900/50 rounded-xl flex items-center justify-center text-2xl mb-6">🎯</div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h3>
          <p className="text-slate-600 dark:text-slate-400">
            To filter the noise and deliver high-signal, deeply researched insights that help our readers navigate an increasingly complex world.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-3xl"
        >
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-xl flex items-center justify-center text-2xl mb-6">👁️</div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Our Vision</h3>
          <p className="text-slate-600 dark:text-slate-400">
            To become the defining platform for digital long-form content, setting the absolute standard for typographic and visual excellence.
          </p>
        </motion.div>
      </div>
      
    </div>
  );
}
