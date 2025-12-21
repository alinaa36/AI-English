import type { Variants } from "framer-motion";

export const pageVariants: Variants = {
  initial: {
    opacity: 0,
    y: 100,
    filter: "saturate(0%) blur(10px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "saturate(100%) blur(0px)",
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -100,
    filter: "saturate(0%) blur(10px)",
    transition: {
      duration: 0.8,
      ease: "easeIn",
    },
  },
};

export const childVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.3, ease: "easeOut" },
  },
};


export const containerVariants: Variants = {
  initial: {
    opacity: 0,
    y: 60,
    filter: "saturate(0%) blur(10px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "saturate(100%) blur(0px)",
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.15, 
    },
  },
  exit: {
    opacity: 0,
    y: -60,
    filter: "saturate(0%) blur(10px)",
    transition: { duration: 0.8 },
  },
};

export const itemVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  },
};

