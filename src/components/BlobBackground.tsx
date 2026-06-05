import { motion } from "motion/react";

export function BlobBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Orange Blob */}
      <motion.div
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[10%] -left-[10%] w-[40vw] h-[40vw] rounded-full bg-brand-400/20 dark:bg-brand-600/30 blur-3xl mix-blend-multiply dark:mix-blend-lighten"
      />
      
      {/* Red Blob */}
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-[60%] left-[60%] w-[50vw] h-[50vw] rounded-full bg-red-400/20 dark:bg-red-600/30 blur-3xl mix-blend-multiply dark:mix-blend-lighten"
      />

      {/* Blue Blob */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
        className="absolute top-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-blue-400/20 dark:bg-blue-600/30 blur-3xl mix-blend-multiply dark:mix-blend-lighten"
      />
      
      {/* Center ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[50vh] bg-gradient-to-b from-transparent via-black/5 dark:via-black/70 to-transparent blur-3xl opacity-50" />
    </div>
  );
}
