import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'gradient' | 'outline-green';
}

export const Button = ({ className = '', variant = 'default', ...props }: ButtonProps) => {
  const baseClasses = 'px-6 py-2 rounded-lg font-bold transition-all duration-300 active:scale-95 cursor-pointer';

  const variantClasses = {
    default: 'bg-white text-black hover:bg-gray-100', // Standard white button
    outline: 'border border-gray-700 hover:border-dragon-green text-white', // Standard dark mode outline
    'outline-green': 'border border-dragon-green text-dragon-green hover:bg-dragon-green/10', // Dragon Green Border
    gradient: `
      bg-gradient-to-r from-dragon-green to-[#8db377] 
      text-black 
      shadow-[0_0_15px_rgba(174,220,147,0.3)]
      hover:shadow-[0_0_20px_rgba(174,220,147,0.5)]
      hover:brightness-105
      border border-dragon-green/50
    `
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
};
