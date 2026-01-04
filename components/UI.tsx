import React from 'react';
import { LucideIcon } from 'lucide-react';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', size = 'md', icon: Icon, className = '', ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";
  
  const variants = {
    primary: "bg-brand-green hover:bg-brand-darkGreen text-white focus:ring-brand-green shadow-lg shadow-brand-green/20 hover:shadow-brand-green/40",
    secondary: "bg-brand-blue hover:bg-brand-darkBlue text-white focus:ring-brand-blue shadow-lg shadow-brand-blue/20",
    outline: "border-2 border-brand-green text-brand-darkGreen hover:bg-brand-soft",
    danger: "bg-red-500 hover:bg-red-600 text-white focus:ring-red-500 shadow-lg shadow-red-500/20"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="w-4 h-4 mr-2" />}
      {children}
    </button>
  );
};

// --- Section Title ---
export const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="text-center mb-12 animate-fade-in-up">
    <h2 className="text-3xl lg:text-5xl font-bold text-gray-800 font-bengali leading-tight">{title}</h2>
    {subtitle && <div className="mt-4 w-24 h-1.5 bg-brand-green mx-auto rounded-full"></div>}
    {subtitle && <p className="mt-4 text-gray-600 max-w-2xl mx-auto font-serif-bangla text-lg lg:text-xl">{subtitle}</p>}
  </div>
);

// --- Card ---
export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 ${className}`}>
    {children}
  </div>
);

// --- Input Field ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  containerClassName?: string;
}
export const Input: React.FC<InputProps> = ({ label, className = '', containerClassName = '', ...props }) => (
  <div className={`mb-5 group ${containerClassName}`}>
    <label className="block text-sm font-semibold text-gray-600 mb-2 font-bengali transition-colors group-focus-within:text-brand-green">{label}</label>
    <input 
      className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg shadow-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all duration-300 font-bengali ${className}`}
      {...props}
    />
  </div>
);