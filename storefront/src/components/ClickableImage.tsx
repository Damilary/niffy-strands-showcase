"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightbox from "./ImageLightbox";

interface ClickableImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  children?: React.ReactNode;
}

export default function ClickableImage({ src, alt, fill, className, priority, sizes, children }: ClickableImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div 
        className="relative cursor-pointer group w-full h-full"
        onClick={() => setIsOpen(true)}
      >
        {fill ? (
          <Image src={src} alt={alt} fill className={className} priority={priority} sizes={sizes || "100vw"} />
        ) : (
          <Image src={src} alt={alt} width={800} height={600} className={className} priority={priority} sizes={sizes || "100vw"} />
        )}
        {/* Hover preview indicator */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-2.5 shadow-lg">
            <svg className="w-4 h-4 text-[#2D2424]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </div>
        </div>
        {children}
      </div>
      <ImageLightbox
        images={[src]}
        initialIndex={0}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
