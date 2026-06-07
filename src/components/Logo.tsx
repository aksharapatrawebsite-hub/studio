
import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative h-12 w-12 flex items-center justify-center bg-white rounded-full shadow-sm">
        <div className="absolute inset-0 opacity-10 bg-[url('https://picsum.photos/seed/globe/100/100')] bg-cover rounded-full"></div>
        <svg viewBox="0 0 100 100" className="w-10 h-10 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Kalasha Body */}
          <path d="M50 85C65 85 75 75 75 60C75 45 65 35 50 35C35 35 25 45 25 60C25 75 35 85 50 85Z" fill="#B45309" />
          <path d="M40 35C40 25 45 20 50 20C55 20 60 25 60 35" stroke="#B45309" strokeWidth="4" />
          {/* Mango Leaves */}
          <path d="M35 35L25 20" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 30V15" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <path d="M65 35L75 20" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          {/* Subtle details for letters/children/trees flow */}
          <circle cx="30" cy="55" r="2" fill="white" className="animate-pulse" />
          <circle cx="70" cy="65" r="2" fill="white" className="animate-pulse" />
          <rect x="45" y="70" width="10" height="2" fill="white" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline font-bold text-xl leading-none text-primary">Akshara Patra</span>
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Billion Hopes Initiative</span>
      </div>
    </div>
  );
}
