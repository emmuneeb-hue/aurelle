"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Full sequence only on the home page, once per session
    if (pathname !== "/" || sessionStorage.getItem("aurelle-loaded")) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    let value = 0;
    const interval = setInterval(() => {
      value += Math.random() * 14 + 4;
      if (value >= 100) {
        value = 100;
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("aurelle-loaded", "1");
          document.documentElement.style.overflow = "";
        }, 450);
      }
      setProgress(Math.floor(value));
    }, 120);
    return () => {
      clearInterval(interval);
      document.documentElement.style.overflow = "";
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink text-cream"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.p
            className="display text-[13vw] leading-none md:text-[8vw]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          >
            AURELLE
          </motion.p>
          <div className="mt-8 flex w-56 items-center gap-4">
            <div className="h-px flex-1 bg-cream/20">
              <motion.div
                className="h-px bg-bronze"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="eyebrow tabular-nums text-cream/60">{progress}%</span>
          </div>
          <p className="eyebrow mt-6 text-cream/40">Crafted for Timeless Living</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
