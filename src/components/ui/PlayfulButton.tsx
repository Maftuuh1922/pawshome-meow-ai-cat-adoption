import React from 'react';
import { cn } from '@/lib/utils';
interface PlayfulButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'yellow' | 'coral' | 'mint' | 'navy';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}
export function PlayfulButton({ 
  children, 
  className, 
  variant = 'yellow', 
  size = 'md',
  ...props 
}: PlayfulButtonProps) {
  const variants = {
    yellow: 'bg-yellow text-navy',
    coral: 'bg-coral text-white',
    mint: 'bg-mint text-navy',
    navy: 'bg-navy text-white',
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-lg border-2 shadow-hard',
    md: 'px-6 py-3 text-lg rounded-xl border-4 shadow-hard',
    lg: 'px-10 py-4 text-xl rounded-2xl border-4 shadow-hard-lg',
    xl: 'px-12 py-6 text-2xl rounded-3xl border-4 shadow-hard-lg',
  };
  return (
    <button
      className={cn(
        "font-black tracking-tight uppercase transition-all duration-200 active:translate-y-1 active:shadow-none hover:-translate-y-1 border-navy",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}