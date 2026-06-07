import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative h-12 w-12 flex items-center justify-center bg-white rounded-lg shadow-sm border border-primary/10">
        <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Elegant Brass Vessel */}
          <path 
            d="M50 85C68 85 82 73 82 55C82 45 72 35 50 35C28 35 18 45 18 55C18 73 32 85 50 85Z" 
            fill="#B45309"
            className="drop-shadow-sm"
          />
          <path 
            d="M35 35C35 25 42 20 50 20C58 20 65 25 65 35" 
            stroke="#B45309" 
            strokeWidth="5" 
            strokeLinecap="round" 
          />
          {/* Mango Leaves */}
          <path d="M50 30C50 30 45 10 30 15" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 25V5" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 30C50 30 55 10 70 15" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          {/* Center Glow */}
          <circle cx="50" cy="62" r="10" fill="white" fillOpacity="0.2" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline font-bold text-xl leading-none text-primary tracking-tight">Akshara Patra</span>
        <span className="text-[9px] uppercase tracking-[0.2em] text-accent font-bold mt-0.5">Billion Hopes Initiative</span>
      </div>
    </div>
  );
}