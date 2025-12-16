import React from 'react';
import { Timeline } from './components/Timeline';
import { EventDisplay } from './components/EventDisplay';
import { Header } from './components/Header';
import { IntroModal } from './components/IntroModal';
import { PresenterProvider } from './contexts/PresenterContext';

const MainLayout: React.FC = () => {
  return (
    <div className="h-screen w-screen bg-[#050b14] text-white flex flex-col overflow-hidden font-sans selection:bg-amber-500/30 relative">
      
      {/* Cinematic Film Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}></div>

      {/* Deep Space / Historical Atmosphere Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Subtle star texture */}
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        
        {/* Deep ambient glows - Animated */}
        <div className="absolute top-[-10%] left-[20%] w-[60vw] h-[60vw] bg-blue-900/10 blur-[150px] rounded-full mix-blend-screen animate-pulse duration-[8000ms]"></div>
        <div className="absolute bottom-[-10%] right-[20%] w-[60vw] h-[60vw] bg-amber-900/10 blur-[150px] rounded-full mix-blend-screen animate-pulse duration-[10000ms]"></div>
      </div>

      {/* Logic Components */}
      <Header />
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative z-10 pt-0 pb-0 min-h-0">
        <EventDisplay />
      </main>

      {/* Timeline Controls */}
      <Timeline />

      {/* Modals */}
      <IntroModal />

    </div>
  );
};

const App: React.FC = () => {
  return (
    <PresenterProvider>
      <MainLayout />
    </PresenterProvider>
  );
};

export default App;