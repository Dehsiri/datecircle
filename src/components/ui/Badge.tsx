import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'success' | 'gold';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'secondary',
  className,
}) => {
  const variants = {
    primary: 'bg-rose-primary text-white',
    secondary: 'bg-rose-light text-rose-primary border border-rose-100',
    outline: 'border border-gray-200 bg-white text-gray-700',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    gold: 'bg-amber-50 text-amber-700 border border-amber-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
