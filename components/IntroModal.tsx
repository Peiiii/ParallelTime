import React from 'react';
import { Sparkles, Globe2 } from 'lucide-react';
import { useUIStore } from '../stores/uiStore';
import { usePresenter } from '../hooks/usePresenter';

export const IntroModal: React.FC = () => {
  const showIntro = useUIStore((state) => state.showIntro);
  const presenter = usePresenter();

  if (!showIntro) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050b14]/90 backdrop-blur-xl transition-opacity duration-700 animate-in fade-in fill-mode-forwards">
      <div className="bg-[#0a0f1e] border border-slate-700/30 p-10 md:p-14 rounded-[2rem] max-w-xl w-full shadow-[0_0_80px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden group">
        
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] mix-blend-overlay"></div>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent"></div>
        
        <div className="flex justify-center mb-8 relative z-10">
            <div className="p-5 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-[inset_0_2px_4px_rgba(255,255,255,0.05)]">
              <Globe2 className="w-10 h-10 text-amber-500/90" strokeWidth={1.5} />
            </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-['Cinzel'] text-center text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 mb-8 tracking-wide drop-shadow-sm">
          Parallel Time
        </h2>
        
        <div className="space-y-6 text-slate-300 font-light leading-loose text-justify mb-10 px-4">
          <p>
            History is often taught as isolated threads. We weave them back into a tapestry.
          </p>
          <p>
            Slide through the ages to witness the <span className="text-amber-200/80 font-serif italic">synchronicity of civilization</span>. While a poet wrote in Chang'an, a cathedral rose in Europe, and a temple aligned with the stars in Maya.
          </p>
          <p className="text-center text-amber-500/80 italic font-serif pt-6 border-t border-slate-800/50 mt-8 text-lg">
            “ What else was happening right then? ”
          </p>
        </div>
        
        <button 
          onClick={presenter.ui.hideIntro}
          className="group w-full relative overflow-hidden bg-slate-800 text-amber-100 font-serif italic tracking-widest py-5 px-6 rounded-xl transition-all duration-300 shadow-xl border border-slate-700 hover:border-amber-500/50"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-600/20 to-amber-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="relative z-10 flex items-center justify-center gap-3">
             <Sparkles className="w-4 h-4 text-amber-400" />
             ENTER THE TIMELINE
             <Sparkles className="w-4 h-4 text-amber-400" />
          </span>
        </button>
        
        <div className="mt-8 flex justify-center items-center gap-2 opacity-40">
           <div className="h-px w-8 bg-slate-500"></div>
           <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-sans">
             Powered by Gemini 2.5
           </p>
           <div className="h-px w-8 bg-slate-500"></div>
        </div>
      </div>
    </div>
  );
};