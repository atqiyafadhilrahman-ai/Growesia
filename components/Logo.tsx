
import React from 'react';
import { motion, Variants } from 'framer-motion';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const Logo: React.FC<LogoProps> = ({ className = "", size = "md" }) => {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl"
  };

  // Professional glitch animation variant
  // Added explicit Variants type to fix ease string literal inference errors
  const glitchVariant: Variants = {
    hover: {
      x: [0, -1.5, 1.5, -0.5, 0.5, 0],
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        times: [0, 0.2, 0.4, 0.6, 0.8, 1],
      }
    }
  };

  // Secondary subtle color shift variant
  // Added explicit Variants type to fix ease string literal inference errors
  const colorShiftVariant: Variants = {
    hover: {
      textShadow: [
        "0px 0px 0px rgba(255,0,0,0)",
        "1px 0px 0px rgba(255,0,0,0.3)",
        "-1px 0px 0px rgba(0,255,255,0.3)",
        "0px 0px 0px rgba(0,0,0,0)"
      ],
      transition: {
        duration: 0.2,
        ease: "linear"
      }
    }
  };

  return (
    <motion.div 
      className={`flex items-center select-none cursor-pointer group ${className}`}
      whileHover="hover"
    >
      <span className={`${sizeClasses[size]} font-extrabold tracking-tight relative flex`}>
        {/* First part: Grow */}
        <motion.span 
          style={{ color: '#D1A12A' }}
          variants={glitchVariant}
        >
          Grow
        </motion.span>

        {/* Second part: esia */}
        <motion.span 
          style={{ color: '#1E40AF' }}
          className="dark:text-blue-500"
          variants={glitchVariant}
          transition={{ delay: 0.05 }} // Slight delay for offset effect
        >
          esia
        </motion.span>

        {/* Subtle decorative "glitch" overlay that appears on hover */}
        <motion.span
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity"
          variants={colorShiftVariant}
          aria-hidden="true"
        >
          <span style={{ color: '#D1A12A' }}>Grow</span>
          <span style={{ color: '#1E40AF' }} className="dark:text-blue-500">esia</span>
        </motion.span>
      </span>
    </motion.div>
  );
};

export default Logo;
