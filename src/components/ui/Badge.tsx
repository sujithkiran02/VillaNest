import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'light' | 'orange' | 'dark';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'light',
  className = ''
}) => {
  const variants = {
    light: 'bg-white/80 text-brand-dark/80 border border-brand-border',
    orange: 'bg-brand-orange/10 text-brand-orange border border-brand-orange/20',
    dark: 'bg-brand-dark/80 text-white/90 border border-white/10'
  };

  return (
    <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-semibold tracking-widest uppercase ${variants[variant]} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
      <span>{children}</span>
    </div>
  );
};
