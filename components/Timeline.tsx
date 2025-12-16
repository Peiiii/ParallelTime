import React, { useRef, useEffect } from 'react';
import { TIMELINE_POINTS } from '../constants';
import { useHistoryStore } from '../stores/historyStore';
import { usePresenter } from '../hooks/usePresenter';

export const Timeline: React.FC = () => {
  const selectedYear = useHistoryStore((state) => state.selectedYear);
  const presenter = usePresenter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      const selectedElement = document.getElementById(`year-${selectedYear}`);
      if (selectedElement) {
        const container = scrollContainerRef.current;
        const scrollLeft = selectedElement.offsetLeft - (container.clientWidth / 2) + (selectedElement.clientWidth / 2);
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
      }
    }
  }, [selectedYear]);

  return (
    <div className="relative w-full h-36 flex flex-col justify-end shrink-0 z-30 pointer-events-none">
      
      {/* High-End Glass Background */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-[#050b14]/90 pointer-events-auto backdrop-blur-sm border-t border-white/5 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.5)]">
        {/* Subtle noise texture overlay for realism */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
      </div>
      
      {/* Center Indicator (The "Needle") */}
      <div className="absolute left-1/2 bottom-0 h-16 w-px bg-amber-500 z-50 pointer-events-none shadow-[0_0_15px_2px_rgba(245,158,11,0.4)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-amber-100 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.8)]"></div>
      </div>

      {/* Scrollable Track */}
      <div 
        ref={scrollContainerRef}
        className="relative flex items-end overflow-x-auto no-scrollbar px-[50vw] pb-0 gap-0 h-full snap-x snap-mandatory pointer-events-auto cursor-grab active:cursor-grabbing"
      >
        {TIMELINE_POINTS.map((point, index) => {
          const isSelected = point.year === selectedYear;
          const isLast = index === TIMELINE_POINTS.length - 1;
          
          return (
            <div key={point.year} className="flex items-end h-full pb-6">
              
              {/* Year Interactive Zone */}
              <button
                id={`year-${point.year}`}
                onClick={() => presenter.history.selectYear(point.year)}
                className={`snap-center shrink-0 w-32 md:w-40 flex flex-col items-center justify-end group focus:outline-none transition-all duration-500 z-10 h-full pb-2`}
              >
                {/* Year Text */}
                <div className={`transition-all duration-500 mb-auto mt-4 ${
                   isSelected ? '-translate-y-1' : 'translate-y-2'
                }`}>
                   <span className={`font-['Cinzel'] text-sm md:text-xl tracking-wider transition-all duration-500 block text-center ${
                      isSelected 
                        ? 'text-amber-100 font-bold drop-shadow-[0_2px_10px_rgba(245,158,11,0.5)] scale-110' 
                        : 'text-slate-600 group-hover:text-slate-400'
                    }`}>
                      {Math.abs(point.year)}
                   </span>
                   <span className={`text-[10px] text-slate-600 block text-center uppercase tracking-widest mt-1 ${isSelected ? 'opacity-0' : 'opacity-100'}`}>
                     {point.year < 0 ? 'BCE' : 'CE'}
                   </span>
                </div>

                {/* Era Name (Floating above) */}
                <div className={`absolute bottom-20 transition-all duration-700 ${
                  isSelected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                }`}>
                   <div className="px-3 py-1 rounded-full bg-amber-950/40 border border-amber-900/50 backdrop-blur-md">
                     <span className="text-[10px] md:text-xs text-amber-500/90 uppercase tracking-[0.2em] whitespace-nowrap font-medium">
                       {point.eraName}
                     </span>
                   </div>
                </div>
                
                {/* Main Tick */}
                <div className={`w-px transition-all duration-500 ${
                  isSelected ? 'h-10 bg-gradient-to-t from-amber-500 via-amber-400 to-transparent opacity-100' : 'h-6 bg-slate-700 group-hover:bg-slate-500'
                }`}></div>
              </button>

              {/* Precision Ruler Ticks (Between years) */}
              {!isLast && (
                 <div className="flex justify-between items-end w-32 md:w-40 px-0 opacity-30 pb-2">
                    {/* 7 ticks for precise feel */}
                    <div className="w-px h-2 bg-slate-600"></div>
                    <div className="w-px h-3 bg-slate-600"></div>
                    <div className="w-px h-2 bg-slate-600"></div>
                    <div className="w-px h-4 bg-slate-500"></div> {/* Midpoint */}
                    <div className="w-px h-2 bg-slate-600"></div>
                    <div className="w-px h-3 bg-slate-600"></div>
                    <div className="w-px h-2 bg-slate-600"></div>
                 </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Cinematic Vignette on Sides */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-[#050b14] via-[#050b14]/90 to-transparent pointer-events-none z-20"></div>
      <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-[#050b14] via-[#050b14]/90 to-transparent pointer-events-none z-20"></div>
    </div>
  );
};