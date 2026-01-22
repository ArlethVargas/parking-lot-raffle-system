import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-300 focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]';

  const variants = {
    primary: 'bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 text-white hover:shadow-2xl hover:shadow-purple-500/50 focus:ring-purple-500/30 font-extrabold',
    secondary: 'bg-white text-gray-800 border-2 border-gray-300 hover:border-purple-400 hover:bg-purple-50 focus:ring-purple-400/30 hover:shadow-xl font-bold',
    danger: 'bg-gradient-to-br from-rose-600 to-pink-600 text-white hover:shadow-2xl hover:shadow-rose-500/50 focus:ring-rose-500/30 font-extrabold',
    ghost: 'bg-transparent text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 focus:ring-purple-400/20 font-bold',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-sm gap-2',
    md: 'px-7 py-3.5 text-base gap-2.5',
    lg: 'px-9 py-4 text-lg gap-3',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type="button"
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

Button.defaultProps = {
  variant: 'primary',
  size: 'md',
  fullWidth: false,
};
