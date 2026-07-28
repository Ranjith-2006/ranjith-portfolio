import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + Math.random() * 8 + 4;
      });
    }, 60);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
        style={{ background: "#0f172a" }}
      >
        {/* Animated blobs */}
        <div className="blob blob-1 absolute top-1/4 left-1/4 opacity-40" />
        <div className="blob blob-2 absolute bottom-1/4 right-1/4 opacity-30" />

        {/* Logo / Name */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mb-10"
        >
          <div
            className="text-5xl font-black gradient-text text-glow select-none"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            &lt;YN /&gt;
          </div>
        </motion.div>

        {/* Progress bar */}
        <div className="w-64 h-1 rounded-full bg-white/10 overflow-hidden mb-4">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)",
              width: `${progress}%`,
              transition: "width 0.1s ease",
            }}
          />
        </div>

        <motion.p
          className="text-slate-400 text-sm tracking-widest uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          Loading Portfolio...
        </motion.p>

        {/* Spinning ring */}
        <motion.div
          className="mt-8 w-12 h-12 rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "#6366f1",
            borderRightColor: "#8b5cf6",
          }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default Loader;
