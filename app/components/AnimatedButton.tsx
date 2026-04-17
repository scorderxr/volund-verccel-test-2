"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

export default function AnimatedButton({
  href,
  children,
  className = "",
  id,
}: {
  href: string;
  children: ReactNode;
  variant?: "orange" | "orange-dark";
  id?: string;
  className?: string;
}) {
  return (
    <motion.a
      href={href}
      id={id}
      className={`relative inline-flex items-center justify-center bg-volund-orange text-volund-dark ${className}`}
      whileTap={{ scale: 0.97 }}
      initial={{ borderRadius: 2 }}
      whileHover={{ borderRadius: 32 }}
      transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
    >
      <span>{children}</span>
    </motion.a>
  );
}
