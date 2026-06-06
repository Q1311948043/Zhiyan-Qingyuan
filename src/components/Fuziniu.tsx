import React from 'react';

interface FuziniuProps {
  expression?: 'welcome' | 'praise' | 'teach' | 'guide' | 'warn' | 'meditate';
  className?: string;
  size?: number;
}

export const Fuziniu: React.FC<FuziniuProps> = ({ expression = 'welcome', className = '', size = 80 }) => {
  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`} style={{ width: size, height: size }}>
      {/* Interactive expression text cloud optionally shown on wrapper hover or just plain SVG */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md transition-all duration-300 transform hover:scale-105"
      >
        {/* Background Aura */}
        <circle cx="60" cy="65" r="45" fill="#FAF5ED" stroke="#E6D3B8" strokeWidth="1" strokeDasharray="3 3" />
        
        {/* Scholar Gown Outer Collar (White) */}
        <path d="M40 95 L60 80 L80 95 L60 115 Z" fill="#FFFFFF" stroke="#D3C5B1" strokeWidth="1.5" />
        {/* Scholar Gown Inner Collar (Crimson) */}
        <path d="M48 91 L60 81 L72 91 L60 102 Z" fill="#B32323" />
        {/* Gown sash/belt */}
        <rect x="52" y="102" width="16" height="5" rx="1.5" fill="#846643" />

        {/* Gray Cow Head Ears & Base structure */}
        {/* Left Ear */}
        <path d="M22 45 C15 45 14 55 25 55 Z" fill="#9CA3AF" stroke="#6B7280" strokeWidth="1" />
        <path d="M20 48 C16 48 16 52 22 52 Z" fill="#FCA5A5" />
        {/* Right Ear */}
        <path d="M98 45 C105 45 106 55 95 55 Z" fill="#9CA3AF" stroke="#6B7280" strokeWidth="1" />
        <path d="M100 48 C104 48 104 52 98 52 Z" fill="#FCA5A5" />

        {/* Black-and-White Taiji Horns */}
        {/* Left Horn - Black representing Yin */}
        <path d="M35 32 C30 20 20 25 22 15 C26 23 35 25 38 30 Z" fill="#1F2937" stroke="#111827" strokeWidth="1" />
        {/* Right Horn - White representing Yang */}
        <path d="M85 32 C90 20 100 25 98 15 C94 23 85 25 82 30 Z" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
        {/* Minimalist ring decoration on Yang Horn representing Taiji spark */}
        <circle cx="91" cy="22" r="2" fill="#1F2937" />

        {/* Grey Cow Head Base */}
        <ellipse cx="60" cy="55" rx="35" ry="28" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.5" />
        {/* Muzzle (Lighter Grey-pinkish) */}
        <ellipse cx="60" cy="67" rx="22" ry="14" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.2" />

        {/* Nostrils */}
        <circle cx="53" cy="66" r="2.5" fill="#9CA3AF" />
        <circle cx="67" cy="66" r="2.5" fill="#9CA3AF" />

        {/* Square Spectacles (Fuziniu's signature Glasses) */}
        {/* Left Frame */}
        <rect x="36" y="42" width="18" height="14" rx="2" fill="none" stroke="#B32323" strokeWidth="2.5" />
        {/* Right Frame */}
        <rect x="66" y="42" width="18" height="14" rx="2" fill="none" stroke="#B32323" strokeWidth="2.5" />
        {/* Specs Bridge */}
        <line x1="54" y1="48" x2="66" y2="48" stroke="#B32323" strokeWidth="2.5" />

        {/* Interactive Pupils/Eyes behind spectacles depending on Expression */}
        {expression === 'welcome' && (
          <>
            {/* Happy Eyes */}
            <path d="M41 49 Q45 44 49 49" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M71 49 Q75 44 79 49" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
            {/* Soft blush */}
            <ellipse cx="32" cy="57" rx="4" ry="2.5" fill="#FB7185" fillOpacity="0.4" />
            <ellipse cx="88" cy="57" rx="4" ry="2.5" fill="#FB7185" fillOpacity="0.4" />
            {/* Grinning Mouth */}
            <path d="M54 71 Q60 77 66 71" fill="none" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {expression === 'praise' && (
          <>
            {/* Sparkly Starry Eyes */}
            <path d="M41 49 L49 49 M45 45 L45 53" fill="none" stroke="#B32323" strokeWidth="2" strokeLinecap="round" />
            <path d="M71 49 L79 49 M75 45 L75 53" fill="none" stroke="#B32323" strokeWidth="2" strokeLinecap="round" />
            {/* Big Smile */}
            <path d="M50 71 Q60 82 70 71 Z" fill="#FCA5A5" stroke="#1F2937" strokeWidth="1.5" />
            <ellipse cx="30" cy="58" rx="5" ry="3" fill="#FB7185" fillOpacity="0.6" />
            <ellipse cx="90" cy="58" rx="5" ry="3" fill="#FB7185" fillOpacity="0.6" />
          </>
        )}

        {expression === 'teach' && (
          <>
            {/* Wise focused eyes */}
            <circle cx="45" cy="49" r="3" fill="#111827" />
            <circle cx="75" cy="49" r="3" fill="#111827" />
            <path d="M42 39 Q45 37 48 39" fill="none" stroke="#111827" strokeWidth="1.5" />
            <path d="M72 39 Q75 37 78 39" fill="none" stroke="#111827" strokeWidth="1.5" />
            {/* Eloquent speech bubble-ready open mouth */}
            <ellipse cx="60" cy="72" rx="4" ry="3" fill="#374151" />
          </>
        )}

        {expression === 'guide' && (
          <>
            {/* Looking to the side/forward happily */}
            <circle cx="47" cy="49" r="3" fill="#111827" />
            <circle cx="77" cy="49" r="3" fill="#111827" />
            {/* Little friendly smirk */}
            <path d="M56 71 Q60 74 65 70" fill="none" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
          </>
        )}

        {expression === 'warn' && (
          <>
            {/* Serious alert eyes */}
            <path d="M41 44 L49 47" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            <path d="M79 44 L71 47" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            <circle cx="45" cy="50" r="2.5" fill="#1F2937" />
            <circle cx="75" cy="50" r="2.5" fill="#1F2937" />
            {/* Waving straight line mouth */}
            <path d="M54 72 Q60 70 66 72" fill="none" stroke="#1F2937" strokeWidth="1.5" />
          </>
        )}

        {expression === 'meditate' && (
          <>
            {/* Peaceful closed eyes */}
            <path d="M41 48 Q45 52 49 48" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
            <path d="M71 48 Q75 52 79 48" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
            {/* Blissful thin curve smile */}
            <path d="M55 72 Q60 75 65 72" fill="none" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
};
