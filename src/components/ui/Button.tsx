import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  withArrow?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  withArrow = true,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-between font-sans font-medium transition-all duration-300 rounded-full group cursor-pointer';

  const variants = {
    primary: 'bg-brand-orange hover:bg-brand-orange-hover text-white shadow-soft hover:shadow-glow',
    secondary: 'bg-white hover:bg-brand-sand text-brand-dark shadow-soft',
    dark: 'bg-brand-dark hover:bg-black text-white shadow-soft',
    outline: 'border border-brand-dark/20 hover:border-brand-dark text-brand-dark bg-transparent'
  };

  const sizes = {
    sm: 'text-xs py-2 px-4 gap-2',
    md: 'text-sm py-2.5 pl-5 pr-2 gap-3',
    lg: 'text-base py-3.5 pl-6 pr-3 gap-4'
  };

  const arrowSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-8 h-8'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      <span className="tracking-wide uppercase text-xs font-semibold">{children}</span>
      {withArrow && (
        <span className={`${arrowSizes[size]} rounded-full bg-black/20 group-hover:bg-black/30 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5`}>
          <ArrowRight className="w-3.5 h-3.5 text-white" />
        </span>
      )}
    </button>
  );
};
