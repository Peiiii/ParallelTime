import React from 'react';
import { Info, History } from 'lucide-react';
import { usePresenter } from '../hooks/usePresenter';

export const Header: React.FC = () => {
  const presenter = usePresenter();

  return (
    <header className="fixed top-0 left-0 w-full px-8 py-6 z-40 flex justify-between items-center bg-gradient-to-b from-[#050b14] via-[#050b14]/80 to-transparent pointer-events-none">
      <div className="pointer-events-auto group cursor-default flex items-center gap-4">
        <div className="p-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-all duration-500">
           <History className="w-5 h-5 text-slate-400 group-hover:text-amber-500 transition-colors" />
        </div>
        <h1 className="flex flex-col">
           <span className="font-['Cinzel'] text-xl font-bold tracking-[0.15em] text-slate-200 group-hover:text-amber-100 transition-colors duration-500 drop-shadow-lg">
             PARALLEL TIME
           </span>
           <span className="text-[10px] text-slate-500 tracking-[0.4em] uppercase font-sans group-hover:text-amber-500/70 transition-colors duration-500">
             Universal History
           </span>
        </h1>
      </div>
      
      <button 
        onClick={presenter.ui.showIntro}
        className="pointer-events-auto p-3 rounded-full border border-white/5 bg-white/5 text-slate-400 hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/10 transition-all duration-300 backdrop-blur-sm shadow-lg hover:shadow-amber-900/20"
        aria-label="Show Intro"
      >
        <Info className="w-5 h-5" />
      </button>
    </header>
  );
};