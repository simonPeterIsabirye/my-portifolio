import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + 2; // Faster progress
      });
    }, 15);

    // Safety timeout to ensure preloader always closes
    const safetyTimeout = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(safetyTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
        >
          <div className="relative overflow-hidden">
            <motion.h2 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              className="text-4xl md:text-6xl font-display font-black tracking-tighter"
            >
              ELITE PORTFOLIO
            </motion.h2>
          </div>
          
          <div className="mt-12 w-64 h-px bg-white/10 relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-white"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <div className="mt-4 text-[10px] uppercase tracking-[0.5em] text-white/40 font-mono">
            Loading {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
