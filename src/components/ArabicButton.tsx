import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface ArabicButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  full?: boolean;
}

const variants = {
  primary: 'bg-white text-black hover:bg-white/90 shadow-glow',
  secondary: 'bg-white/[0.08] text-white border border-white/10 hover:bg-white/[0.12]',
  ghost: 'bg-transparent text-white/80 hover:bg-white/[0.08] border border-transparent',
  danger: 'bg-red-500/15 text-red-100 border border-red-400/20 hover:bg-red-500/20',
};

export function ArabicButton({ children, variant = 'primary', full, className = '', disabled, ...props }: ArabicButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.97 }}
      whileHover={{ scale: disabled ? 1 : 1.01 }}
      transition={{ duration: 0.15 }}
      disabled={disabled}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${full ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
