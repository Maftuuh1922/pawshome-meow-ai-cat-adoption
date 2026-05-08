import React from 'react';
import { cn } from '@/lib/utils';
interface PlayfulCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}
export function PlayfulCard({ children, className, hoverable = true }: PlayfulCardProps) {
  return (
    <div className={cn(
      "bg-white dark:bg-slate-800 rounded-3xl border-4 border-navy shadow-hard-lg overflow-hidden transition-all duration-200",
      hoverable && "hover:-translate-y-2 hover:shadow-hard-xl",
      className
    )}>
      {children}
    </div>
  );
}