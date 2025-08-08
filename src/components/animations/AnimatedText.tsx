'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  type?: 'fade' | 'slide' | 'scale' | 'typewriter';
}

const textVariants = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  slide: {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  },
  scale: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  },
  typewriter: {
    hidden: { width: 0 },
    visible: { width: 'auto' }
  }
};

export default function AnimatedText({ 
  text, 
  className = '', 
  delay = 0, 
  duration = 0.8,
  type = 'slide'
}: AnimatedTextProps) {
  if (type === 'typewriter') {
    return (
      <motion.div
        className={`overflow-hidden whitespace-nowrap ${className}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={textVariants.typewriter}
        transition={{ duration: duration * 2, delay, ease: 'easeInOut' }}
      >
        {text}
      </motion.div>
    );
  }

  const words = text.split(' ');

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2"
          variants={textVariants[type]}
          transition={{
            duration,
            delay: delay + index * 0.1,
            ease: 'easeOut'
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Gradient text component with animation
interface GradientTextProps {
  children: ReactNode;
  className?: string;
  gradient?: string;
  animate?: boolean;
}

export function GradientText({ 
  children, 
  className = '', 
  gradient = 'from-blue-400 via-purple-400 to-pink-400',
  animate = true 
}: GradientTextProps) {
  return (
    <motion.span
      className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${className} ${
        animate ? 'bg-[length:200%_100%]' : ''
      }`}
      animate={animate ? {
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
      } : {}}
      transition={animate ? {
        duration: 3,
        repeat: Infinity,
        ease: 'linear'
      } : {}}
      style={animate ? {
        backgroundSize: '200% 100%'
      } : {}}
    >
      {children}
    </motion.span>
  );
}

// Glitch text effect
interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = '' }: GlitchTextProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover="hover"
    >
      <motion.span
        className="relative z-10"
        variants={{
          hover: {
            x: [0, -2, 2, 0],
            transition: { duration: 0.2, repeat: 2 }
          }
        }}
      >
        {text}
      </motion.span>
      
      {/* Glitch layers */}
      <motion.span
        className="absolute top-0 left-0 text-red-500 opacity-0"
        variants={{
          hover: {
            opacity: [0, 0.7, 0],
            x: [-2, 2, -2],
            transition: { duration: 0.2, repeat: 2 }
          }
        }}
      >
        {text}
      </motion.span>
      
      <motion.span
        className="absolute top-0 left-0 text-blue-500 opacity-0"
        variants={{
          hover: {
            opacity: [0, 0.7, 0],
            x: [2, -2, 2],
            transition: { duration: 0.2, repeat: 2, delay: 0.1 }
          }
        }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}