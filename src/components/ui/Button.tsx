import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  withArrow?: boolean;
  href?: string;
}

export function Button({ children, className = '', withArrow = false, href, ...props }: ButtonProps) {
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {withArrow && <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" strokeWidth={3} />}
      </span>
      {/* Shine effect */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]" />
    </>
  );

  const baseClasses = `relative inline-flex items-center justify-center font-display uppercase tracking-widest text-xl px-8 py-5 bg-brand-red text-white overflow-hidden group box-glow-intense transition-all duration-300 hover:bg-brand-red-hover rounded-2xl ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={baseClasses}
      {...props}
    >
      {inner}
    </motion.button>
  );
}
