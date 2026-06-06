import React, { useState } from 'react';
import { MapPin, ArrowRight, Compass, Volume2, Calendar } from 'lucide-react';
import { MAP_SPOTS } from '../data';

interface MapInteractiveProps {
  onStartAudioTour: (spotName: string) => void;
  onGoCheckIn: (spotName: string) => void;
  onStartRoute: (routeName: string) => void;
}

export const MapInteractive: React.FC<MapInteractiveProps> = ({
  onStartAudioTour,
  onGoCheckIn,
  onStartRoute,
}) => {
  const [selectedSpotId, setSelectedSpotId] = useState<string>('s1');
  const [activeRoute, setActiveRoute] = useState<'r1' | 'r2' | 'r3'>('r1');

  const getRoutePoints = () => {
    switch (activeRoute) {
      case 'r1':
        return '老君岩 ➔ 天湖 ➔ 舍利塔 ➔ 南台岩';
      case 'r2':
        return '舍利塔 ➔ 弥陀岩 ➔ 千手岩 ➔ 老君岩';
      case 'r3':
        return '天湖 ➔ 南台岩 ➔ 清源洞 ➔ 观音石';
    }
  };

  const getSelectedSpot = () => {
    return MAP_SPOTS.find((s) => s.id === selectedSpotId) || MAP_SPOTS[0];
  };

  const spot = getSelectedSpot();

  return (
    <div className="w-full font-sans">
      {/* Interactive Map Visual Stage */}
      <div className="relative w-full h-[240px] bg-gradient-to-b from-[#E8EEF5] via-[#EAE1D5] to-[#FAF7F2] border border-[#E8DDD0] rounded-2xl overflow-hidden shadow-inner uppercase">
        {/* Watercolor Mountains Backdrops */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-4 left-4 w-40 h-28 bg-[#8B9B90] rounded-full filter blur-xl"></div>
          <div className="absolute top-10 right-2 w-48 h-32 bg-[#A8B2AA] rounded-full filter blur-2xl"></div>
          <div className="absolute bottom-6 left-1/3 w-36 h-24 bg-[#DCD1BF] rounded-full filter blur-xl"></div>
        </div>

        {/* Cloud Lines for Sky Vibe */}
        <div className="absolute inset-x-0 top-6 flex justify-around pointer-events-none">
          <div className="h-[1px] w-24 bg-white/60 shadow-[0_1px_4px_rgba(255,255,255,0.8)] animate-pulse"></div>
          <div className="h-[1px] w-16 bg-white/40 shadow-[0_1px_4px_rgba(255,255,255,0.8)] animate-pulse"></div>
        </div>

        {/* Forest and Mountain Peak stylized assets */}
        <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#FAF7F2]/80 to-transparent pointer-events-none"></div>

        {/* Route visualization line */}
        <svg className="absolute inset-0 pointer-events-none w-full h-full">
          <path
            d="M 100 80 Q 200 130 220 110 T 300 150 T 160 200"
            fill="none"
            stroke="#B32323"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            className="opacity-60"
          />
        </svg>

        {/* Spot Map Markers */}
        {MAP_SPOTS.map((s) => {
          const isSelected = s.id === selectedSpotId;
          return (
            <button
              key={s.id}
              onClick={() => setSelectedSpotId(s.id)}
              className="absolute group transition-transform duration-300 transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 focus:outline-none z-10"
              style={{ left: s.coords.x, top: s.coords.y }}
            >
              {/* Dynamic Wave Halo for active select */}
              {isSelected && (
                <span className="absolute -inset-2 rounded-full bg-[#B32323]/20 animate-ping"></span>
              )}
              
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-lg border shadow-sm transition-all duration-300 ${
                isSelected
                  ? 'bg-[#B32323] text-white border-[#B32323]'
                  : 'bg-white text-[#222222] border-[#E8DDD0] hover:bg-[#FAF7F2]'
              }`}>
                <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#B32323]'}`} />
                <span className="text-[10px] font-semibold tracking-wide whitespace-nowrap">{s.name}</span>
              </div>
            </button>
          );
        })}

        {/* Map Header Compass indicator */}
        <div className="absolute top-3 left-3 bg-white/70 backdrop-blur-md px-2 py-1 rounded-md border border-[#E8DDD0] text-[9px] text-[#777] flex items-center space-x-1">
          <Compass className="w-3 h-3 text-[#A48763] animate-spin-slow" />
          <span>景区分辨率 1:3000</span>
        </div>
      </div>

      {/* Route Selector Tabs */}
      <div className="my-4 grid grid-cols-3 gap-2 bg-[#F3EFE6] p-1 rounded-lg border border-[#E8DDD0]">
        {[
          { key: 'r1', label: '半日精华线' },
          { key: 'r2', label: '禅意文化线' },
          { key: 'r3', label: '自然探秘线' },
        ].map((rt) => (
          <button
            key={rt.key}
            onClick={() => {
              setActiveRoute(rt.key as any);
              onStartRoute(rt.label);
              // select spot according to route
              if (rt.key === 'r1') setSelectedSpotId('s1');
              if (rt.key === 'r2') setSelectedSpotId('s3');
              if (rt.key === 'r3') setSelectedSpotId('s2');
            }}
            className={`py-1.5 text-[11px] font-semibold rounded-md text-center transition-all duration-200 ${
              activeRoute === rt.key
                ? 'bg-[#B32323] text-white opacity-100 shadow-sm'
                : 'text-[#666666] hover:text-[#222222]'
            }`}
          >
            {rt.label}
          </button>
        ))}
      </div>

      {/* Selected Spot Details Card */}
      <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 shadow-sm relative overflow-hidden">
        {/* Subtle decorative stamp */}
        <div className="absolute -top-3 -right-3 w-16 h-16 rounded-full border-2 border-dashed border-[#B32323]/10 flex items-center justify-center text-[#B32323]/10 font-bold text-xs select-none pointer-events-none transform rotate-12">
          清源印记
        </div>

        <div className="flex justify-between items-start mb-1">
          <div>
            <span className="text-[9px] bg-[#A48763]/10 text-[#A48763] font-semibold px-1.5 py-0.5 rounded mr-1.5">
              景点
            </span>
            <span className="text-[10px] text-[#A48763] font-semibold tracking-wide uppercase">
              {spot.tag}
            </span>
            <h4 className="text-sm font-bold text-[#222222] mt-0.5">{spot.name}</h4>
          </div>
          
          <button
            onClick={() => onStartAudioTour(spot.name)}
            className="flex items-center space-x-1 text-[10px] bg-[#B32323]/10 text-[#B32323] px-2 py-1 rounded-full font-semibold hover:bg-[#B32323]/20 transition-all cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>听解说</span>
          </button>
        </div>

        <p className="text-[12px] text-[#555] leading-relaxed mb-4">
          {spot.desc}
        </p>

        {/* Current Route Description Line */}
        <div className="border-t border-[#E8DDD0] pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-1.5 text-[11px] text-[#777]">
            <Calendar className="w-3.5 h-3.5 text-[#A48763]" />
            <span>路线行进：</span>
            <span className="text-[#222] font-semibold">{getRoutePoints()}</span>
          </div>

          <button
            onClick={() => onGoCheckIn(spot.name)}
            className="flex items-center justify-center space-x-1 bg-[#222222] hover:bg-[#B32323] text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-all duration-200"
          >
            <span>去打卡</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
