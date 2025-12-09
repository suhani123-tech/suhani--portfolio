import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { useLocation } from 'wouter';

// Glitch transition variants
const variants = {
  initial: {
    opacity: 0,
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
    filter: 'blur(10px)',
  },
  animate: {
    opacity: 1,
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'polygon(50% 0, 50% 0, 50% 100%, 50% 100%)',
    filter: 'blur(10px)',
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
    },
  },
};

export default function PageTransition({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  
  return (
    <motion.div
      key={location}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      className="w-full min-h-screen"
    >
      {children}
    </motion.div>
  );
}