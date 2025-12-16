
import React from 'react';
import { useHistoryStore } from '../stores/historyStore';
import { Quote, Sparkles } from 'lucide-react';

// Refined high-end themes with subtle borders and deep gradients
const THEMES = [
  { // Red (East Asia / Generic Warm)
    bgGradient: "from-red-500/10",
    textGradient: "from-red-200 to-red-100",
    accent: "text-red-300",
    border: "border-red-500/20",
    bgPill: "bg-red-500/20",
    dot: "bg-red-400",
    shadow: "shadow-[0_8px_30px_rgb(220,38,38,0.06)]"
  },
  { // Blue (Europe / Generic Cool)
    bgGradient: "from-blue-500/10",
    textGradient: "from-blue-200 to-blue-100",
    accent: "text-blue-300",
    border: "border-blue-500/20",
    bgPill: "bg-blue-500/20",
    dot: "bg-blue-400",
    shadow: "shadow-[0_8px_30px_rgb(37,99,235,0.06)]"
  },
  { // Emerald (Americas / Nature)
    bgGradient: "from-emerald-500/10",
    textGradient: "from-emerald-200 to-emerald-100",
    accent: "text-emerald-300",
    border: "border-emerald-500/20",
    bgPill: "bg-emerald-500/20",
    dot: "bg-emerald-400",
    shadow: "shadow-[0_8px_30px_rgb(16,185,129,0.06)]"
  },
  { // Amber (Middle East / Desert)
    bgGradient: "from-amber-500/10",
    textGradient: "from-amber-200 to-amber-100",
    accent: "text-amber-300",
    border: "border-amber-500/20",
    bgPill: "bg-amber-500/20",
    dot: "bg-amber-400",
    shadow: "shadow-[0_8px_30px_rgb(245,158,11,0.06)]"
  }
];

export const EventDisplay: React.FC = () => {
  const data = useHistoryStore(state => state.data);
  const loading = useHistoryStore(state => state.loading);

  // Loading State - Abstract Time Construction
  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 min-h-[50vh]">
        <div className="relative w-32 h-32 flex items-center justify-center">
           <div className="absolute inset-0 border-[0.5px] border-slate-700/30 rounded-full scale-150"></div>
           <div className="absolute inset-0 border border-slate-600/50 rounded-full animate-[spin_10s_linear_infinite]"></div>
           <div className="absolute inset-0 border-t border-amber-500/80 rounded-full animate-[spin_2s_ease-in-out_infinite]"></div>
           <span className="font-serif text-amber-500/60 text-xs tracking-[0.3em] animate-pulse">SYNC</span>
        </div>
        <p className="mt-8 text-slate-500 font-serif tracking-[0.4em] text-xs uppercase opacity-70">
          Constructing Parallel Timeline...
        </p>
      </div>
    );
  }

  // Empty State
  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center relative z-10 text-slate-600 font-serif tracking-widest text-sm uppercase">
        Select a Time Point
      </div>
    );
  }

  const isBCE = data.year < 0;
  const displayYear = Math.abs(data.year);
  const eventCount = data.events.length;

  // Optimized grid layout for cinematic presentation
  const gridColsClass = 
    eventCount === 1 ? 'grid-cols-1 max-w-2xl' :
    eventCount === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-6xl' : 
    eventCount === 3 ? 'grid-cols-1 md:grid-cols-3 max-w-[90rem]' : 
    'grid-cols-1 md:grid-cols-2 xl:grid-cols-4 max-w-[110rem]';

  return (
    <div className="flex-1 relative flex flex-col w-full h-full overflow-hidden">
      
      {/* Background Ambience Slices */}
      <div key={`bg-${data.year}`} className="absolute inset-0 pointer-events-none z-0 flex w-full animate-fade-in duration-[2000ms]">
        {data.events.map((_, index) => {
           const theme = THEMES[index % THEMES.length];
           return (
             <div 
               key={index} 
               className={`h-full flex-1 bg-gradient-to-b ${theme.bgGradient} to-transparent opacity-20`}
             />
           );
        })}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative z-10">
        <div key={data.year} className="min-h-full flex flex-col items-center py-12 md:py-20">
          
          {/* Hero Section: Year & Summary */}
          <div className="w-full max-w-4xl mx-auto px-6 mb-16 md:mb-24 text-center relative animate-fade-in-down">
             <div className="relative inline-block mb-8">
               <h1 className="text-6xl md:text-9xl font-['Cinzel'] font-normal text-transparent bg-clip-text bg-gradient-to-b from-amber-100 to-amber-600/60 tracking-wider drop-shadow-2xl">
                 {isBCE ? `B.C. ${displayYear}` : `${displayYear}`}
               </h1>
               <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"></div>
             </div>
             
             <div className="relative">
                <Quote className="absolute -top-4 -left-6 w-8 h-8 text-slate-700 opacity-50" />
                <p className="text-xl md:text-2xl text-slate-200 font-serif italic font-light leading-relaxed max-w-2xl mx-auto tracking-wide drop-shadow-md">
                  {data.summary}
                </p>
                <Quote className="absolute -bottom-4 -right-6 w-8 h-8 text-slate-700 opacity-50 rotate-180" />
             </div>
          </div>

          {/* Cards Grid */}
          <div className={`w-full mx-auto px-6 md:px-10 grid gap-8 md:gap-16 relative ${gridColsClass}`}>
            
            {data.events.map((event, index) => {
              const theme = THEMES[index % THEMES.length];
              const delayClass = index === 0 ? 'animate-[slide-up_0.8s_ease-out_forwards]' : 
                                 index === 1 ? 'animate-[slide-up_0.8s_ease-out_0.15s_forwards] opacity-0' : 
                                 index === 2 ? 'animate-[slide-up_0.8s_ease-out_0.3s_forwards] opacity-0' : 
                                 'animate-[slide-up_0.8s_ease-out_0.45s_forwards] opacity-0';
              
              return (
                <div 
                  key={`${data.year}-${index}`} 
                  className={`group relative flex flex-col p-6 md:p-8 rounded-2xl border ${theme.border} bg-slate-900/30 backdrop-blur-xl transition-all duration-500 hover:bg-slate-800/50 hover:shadow-2xl hover:-translate-y-1 hover:border-opacity-50 ${delayClass} ${theme.shadow}`}
                >
                  
                  {/* Top Row: Region & Emoji */}
                  <div className="flex justify-between items-start mb-6">
                     <div className="flex flex-col gap-2">
                        <span className={`self-start px-3 py-1 border ${theme.border} ${theme.bgPill} ${theme.accent} text-[10px] tracking-[0.2em] font-sans font-bold uppercase rounded-md`}>
                          {event.tag}
                        </span>
                        <h3 className={`text-sm font-sans font-semibold tracking-wider text-slate-400 uppercase`}>
                          {event.region}
                        </h3>
                     </div>
                     <span className="text-4xl filter drop-shadow-lg grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110">
                       {event.emoji || '🌍'}
                     </span>
                  </div>
                  
                  {/* Headline */}
                  <h2 className={`text-2xl md:text-3xl font-serif font-medium text-slate-100 mb-4 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${theme.textGradient} transition-all duration-500`}>
                    {event.headline}
                  </h2>
                  
                  {/* Keywords Pills */}
                  {event.keywords && event.keywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {event.keywords.map((kw, i) => (
                        <span key={i} className="text-[10px] text-slate-500 border border-slate-700/50 px-2 py-0.5 rounded-full whitespace-nowrap">
                          #{kw}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="w-12 h-px bg-slate-700/50 mb-6 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-slate-500/50 group-hover:to-transparent transition-all duration-700"></div>

                  <p className="text-slate-300/90 text-base md:text-lg font-light leading-relaxed mb-8 flex-grow font-serif">
                    {event.description}
                  </p>

                  {/* Cultural Echo / Fun Fact */}
                  {event.culturalNote && (
                    <div className={`mt-auto relative p-4 rounded-xl bg-[#000000]/20 border border-white/5 group-hover:border-amber-500/20 transition-colors duration-500`}>
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-3 h-3 text-amber-500" />
                        <span className="text-[10px] uppercase text-amber-500/80 tracking-widest font-bold">Time Capsule</span>
                      </div>
                      <p className="text-slate-300 italic font-serif text-sm">
                        “{event.culturalNote}”
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

          </div>
          
          {/* Spacer */}
          <div className="h-48"></div>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};
