"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Navbar from "@/components/Navbar";
import ScrollEffects from "@/components/ui/ScrollEffects";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FrozenRoute from "@/components/FrozenRoute";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [animating, setAnimating] = useState(false);
  const isFirstRender = React.useRef(true);
  // The first page skips the transition. This is done on the page itself, not with
  // <AnimatePresence initial={false}>, because that flag also blocks every whileInView
  // animation inside the page.
  const firstPath = React.useRef(pathname);
  const navigated = React.useRef(false);
  if (pathname !== firstPath.current) navigated.current = true;

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setAnimating(true);
  }, [pathname]);

  useEffect(() => {
    if (!animating) return;
    const timer = setTimeout(() => setAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, [animating]);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <ScrollEffects />
      <div className={`flex-grow grid grid-cols-1 relative w-full ${animating ? "overflow-hidden" : ""}`}>
        <AnimatePresence>
          <motion.main
            key={pathname}
            initial={navigated.current ? { opacity: 0, y: 28 } : false}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: "easeOut" } }}
            onAnimationComplete={() => setAnimating(false)}
            style={animating ? undefined : { transform: "none" }}
            className={`col-start-1 row-start-1 flex-grow w-full min-w-0 bg-white flex flex-col z-10 ${
              animating ? "will-change-transform" : ""
            }`}
          >
            <FrozenRoute>
              {children}
            </FrozenRoute>
          </motion.main>
        </AnimatePresence>
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
    </MotionConfig>
  );
}
