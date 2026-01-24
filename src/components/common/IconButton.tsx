/**
 * IconButton Component
 * A button designed for icons with consistent sizing.
 */

import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'default' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  label: string; // Accessibility label
}

const sizeStyles = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
};

const variantStyles = {
  default: 'bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700',
  ghost: 'bg-transparent hover:bg-gray-100 active:bg-gray-200 text-gray-600',
};

export function IconButton({
  children,
  variant = 'default',
  size = 'md',
  label,
  className = '',
  ...props
}: IconButtonProps) {
  return (
    <button
      className={`
        rounded-full flex items-center justify-center
        transition-colors duration-150
        focus:outline-none focus:ring-2 focus:ring-blue-400
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  );
}

export default IconButton;
