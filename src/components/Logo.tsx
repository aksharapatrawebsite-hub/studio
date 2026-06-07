
import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 transition-all ${className}`}>
      <div className="relative h-12 w-12 flex items-center justify-center bg-white rounded-xl shadow-lg border border-primary/5">
        <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Detailed Brass Vessel (Kalasha) with metallic gradient feel */}
          <path 
            d="M50 88C70 88 84 76 84 58C84 48 74 38 50 38C26 38 16 48 16 58C16 76 30 88 50 88Z" 
            fill="#B8860B"
            className="drop-shadow-md"
          />
          <path 
            d="M32 38C32 28 40 22 50 22C60 22 68 28 68 38" 
            stroke="#B8860B" 
            strokeWidth="6" 
            strokeLinecap="round" 
          />
          {/* Symbolic Mango Leaves of Knowledge */}
          <path d="M50 34C50 34 45 8 28 14" stroke="#065F46" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 28V4" stroke="#065F46" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 34C50 34 55 8 72 14" stroke="#065F46" strokeWidth="5" strokeLinecap="round" />
          {/* Center Vessel Detail for elegance */}
          <circle cx="50" cy="65" r="14" fill="white" fillOpacity="0.2" />
          <rect x="42" y="64" width="16" height="2" fill="white" fillOpacity="0.4" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline font-bold text-2xl leading-none text-primary tracking-tight">Akshara Patra</span>
        <span className="text-[9px] uppercase tracking-[0.4em] text-accent font-black mt-1">Billion Hopes</span>
      </div>
    </div>
  );
}
