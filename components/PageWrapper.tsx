
import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PageWrapperProps {
  children: ReactNode;
  id: string;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children, id }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.99 }}
      transition={{ 
        duration: 0.4, 
        ease: [0.23, 1, 0.32, 1], // Quintic ease-out for a smooth finish
        opacity: { duration: 0.3 },
        y: { type: "spring", damping: 25, stiffness: 200 }
      }}
      className="w-full h-full"
    >
      {children}
    </motion.div>
  );
};

export default PageWrapper;
