
import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 transition-all ${className}`}>
      <div className="relative h-20 w-20 flex items-center justify-center bg-white rounded-2xl shadow-xl border border-primary/5 p-2 group hover:scale-105 transition-transform duration-500">
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Detailed Brass Vessel (Kalasha) */}
          <path 
            d="M50 92C72 92 86 78 86 60C86 48 74 38 50 38C26 38 14 48 14 60C14 78 28 92 50 92Z" 
            fill="url(#brass-gradient)"
            className="drop-shadow-lg"
          />
          <path 
            d="M32 38C32 25 40 20 50 20C60 20 68 25 68 38" 
            stroke="#B8860B" 
            strokeWidth="6" 
            strokeLinecap="round" 
          />
          
          {/* Mango Leaves of Knowledge */}
          <path d="M50 35C50 35 45 5 25 12" stroke="#064E3B" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 28V2" stroke="#064E3B" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 35C50 35 55 5 75 12" stroke="#064E3B" strokeWidth="5" strokeLinecap="round" />
          
          {/* Inner Light/Knowledge Detail */}
          <circle cx="50" cy="65" r="15" fill="white" fillOpacity="0.3" className="animate-pulse" />
          <rect x="42" y="64" width="16" height="2" fill="white" fillOpacity="0.5" />
          
          <defs>
            <linearGradient id="brass-gradient" x1="14" y1="38" x2="86" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#B8860B" />
              <stop offset="0.5" stopColor="#DAA520" />
              <stop offset="1" stopColor="#8B4513" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline font-bold text-3xl leading-none text-primary tracking-tight">Akshara Patra</span>
        <div className="flex items-center gap-2 mt-1">
          <div className="h-[1px] w-4 bg-accent"></div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-black">Billion Hopes Initiative</span>
        </div>
      </div>
    </div>
  );
}
