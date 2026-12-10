"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "@/components/ui/MotionPrimitives";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}