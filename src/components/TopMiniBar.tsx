import React from 'react';
import { ArrowLeft, MoreHorizontal, Circle } from 'lucide-react';

interface TopMiniBarProps {
  title: string;
  onBack?: () => void;
  showBack?: boolean;
}

export const TopMiniBar: React.FC<TopMiniBarProps> = ({ title, onBack, showBack = true }) => {
  return (
    <div className="w-full bg-[#FAF7F2] border-b border-[#E8DDD0] z-30 sticky top-0 font-sans select-none">
      {/* iOS status bar */}
      <div className="h-6 px-4 flex justify-between items-center text-[11px] font-semibold text-[#555555]">
        <span>9:41</span>
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 bg-[#555555] rounded-full scale-75 inline-block"></span>
          <span className="rotate-90 inline-block font-mono">100%</span>
        </div>
      </div>
      
      {/* WeChat Title & Capsule Actions */}
      <div className="h-11 px-4 flex justify-between items-center relative">
        <div className="w-16 flex items-center">
          {showBack && onBack && (
            <button
              onClick={onBack}
              id="btn-nav-back"
              className="p-1 -ml-1 text-[#222222] hover:bg-[#F3EFE6] rounded-full transition-colors active:scale-95 duration-100"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
          )}
        </div>

        {/* Center Title with beautiful calligraphy feeling */}
        <div className="flex-1 text-center font-semibold text-[15px] text-[#222222] truncate tracking-wide font-sans">
          {title}
        </div>

        {/* Simulated capsule menu */}
        <div className="flex items-center space-x-2.5 bg-white/70 backdrop-blur-md border border-[#E8DDD0] h-[30px] px-2.5 rounded-full shadow-sm">
          <button id="btn-capsule-more" className="text-[#333] hover:opacity-80 transition-opacity">
            <MoreHorizontal className="w-4 h-4" />
          </button>
          <div className="w-[1px] h-3.5 bg-[#E8DDD0]"></div>
          <button id="btn-capsule-close" className="text-[#333] hover:opacity-80 transition-opacity">
            <Circle className="w-3.5 h-3.5 fill-[#222] stroke-none" />
          </button>
        </div>
      </div>
    </div>
  );
};
