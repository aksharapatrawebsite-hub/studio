
import React from 'react';
import Image from 'next/image';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative h-16 w-16 md:h-20 md:w-20 flex items-center justify-center bg-white rounded-xl shadow-md border border-slate-100 p-1 group hover:scale-105 transition-transform duration-500 overflow-hidden">
        <Image 
          src="https://lh3.googleusercontent.com/d/1AH8w63emgzADhKFQnHrVUifDAEAXP9J4"
          alt="Akshara Patra Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div className="flex flex-col">
        <span className="font-headline font-bold text-2xl md:text-3xl leading-none text-primary tracking-tight">Akshara Patra</span>
        <div className="flex items-center gap-2 mt-1">
          <div className="h-[1px] w-4 bg-accent"></div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-black">Billion Hopes Initiative</span>
        </div>
      </div>
    </div>
  );
}
