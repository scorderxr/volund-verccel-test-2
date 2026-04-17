"use client";

import { type ReactNode, useMemo } from "react";
import { motion, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const wordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

/**
 * Splits children into words and reveals them one-by-one on scroll.
 *
 * Works with plain strings. For rich content (JSX with <br>, <span>, etc.)
 * pass `disableSplit` to animate the block as a single unit.
 */
export default function TextReveal({
  children,
  as: Tag = "p",
  className = "",
  disableSplit = false,
  once = true,
  amount = 0.3,
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  disableSplit?: boolean;
  once?: boolean;
  amount?: number;
}) {
  // For block-level reveal (JSX children or explicit opt-out of word split)
  if (disableSplit || typeof children !== "string") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once, amount }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    );
  }

  return <SplitReveal text={children} Tag={Tag} className={className} once={once} amount={amount} />;
}

function SplitReveal({
  text,
  Tag,
  className,
  once,
  amount,
}: {
  text: string;
  Tag: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className: string;
  once: boolean;
  amount: number;
}) {
  const words = useMemo(() => text.split(/\s+/), [text]);

  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block"
            variants={wordVariants}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
