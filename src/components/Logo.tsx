
import React from 'react';
import Image from 'next/image';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light';
}

export function Logo({ className = "", variant = 'default' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-secondary';
  const subTextColor = variant === 'light' ? 'text-accent' : 'text-accent';

  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <div className="relative h-20 w-20 md:h-24 md:w-24 flex items-center justify-center bg-white rounded-2xl shadow-md border border-slate-100 p-1.5 overflow-hidden transition-all duration-300">
        <Image 
          src="https://lh3.googleusercontent.com/d/1P5Ll2e5B3bDUqDS0M440MEw-tEYnXBZ8"
          alt="Akshara Patra Logo"
          fill
          className="object-contain p-1"
          priority
        />
      </div>
      <div className="flex flex-col">
        <span className={`font-headline font-bold text-2xl md:text-4xl leading-none ${textColor} tracking-tight`}>Akshara Patra</span>
        <div className="flex items-center mt-1.5">
          <span className={`text-[9px] md:text-[10px] uppercase tracking-[0.15em] ${subTextColor} font-black`}>Quality education is every child's right</span>
        </div>
      </div>
    </div>
  );
}
