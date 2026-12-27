import React from 'react';

export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* 
        Simplified artistic 'NS' intertwined logo 
        Using paths to mimic the serif, flowing style from the reference image
      */}
      <path 
        d="M20 80V20L50 80V20" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <path 
        d="M80 30C80 20 60 20 60 40C60 60 80 60 80 80C80 90 60 90 55 80" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}
