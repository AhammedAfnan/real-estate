
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(
      () => setLoading(false),
      reduceMotion ? 0 : 1800
    );

    return () => clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          aria-hidden="true"
          exit={{ y: "-100%" }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[100] flex flex-col
          items-center justify-center bg-onyx text-ivory"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-6xl tracking-[0.25em] md:text-8xl">
              AUREL
            </h1>

            <p className="mt-3 text-[9px] tracking-[0.45em] text-champagne">
              BEYOND EXTRAORDINARY
            </p>
          </motion.div>

          <div className="mt-12 h-px w-32 overflow-hidden bg-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5 }}
              className="h-full bg-champagne"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
