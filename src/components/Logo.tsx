import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative h-14 w-14 flex items-center justify-center bg-white rounded-2xl shadow-sm border border-accent/10">
        <svg viewBox="0 0 100 100" className="w-10 h-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Elegant Brass Vessel (Kalasha/Patra) */}
          <path 
            d="M50 90C70 90 85 75 85 55C85 45 75 35 50 35C25 35 15 45 15 55C15 75 30 90 50 90Z" 
            fill="url(#brassGradient)" 
            className="drop-shadow-sm"
          />
          <path 
            d="M35 35C35 22 42 18 50 18C58 18 65 22 65 35" 
            stroke="#B45309" 
            strokeWidth="4" 
            strokeLinecap="round" 
          />
          {/* Lush Mango Leaves */}
          <path d="M50 32C50 32 45 10 25 15" stroke="#065F46" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 25V5" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 32C50 32 55 10 75 15" stroke="#065F46" strokeWidth="4" strokeLinecap="round" />
          
          <defs>
            <linearGradient id="brassGradient" x1="15" y1="35" x2="85" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B45309" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          {/* Inner Glow of Potential */}
          <circle cx="50" cy="62" r="8" fill="white" fillOpacity="0.15" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline font-bold text-2xl leading-none text-primary tracking-tight">Akshara Patra</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-accent font-bold mt-1">A Billion Hopes Initiative</span>
      </div>
    </div>
  );
}