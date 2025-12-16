import { create } from 'zustand';

interface UIState {
  showIntro: boolean;
  setShowIntro: (show: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  showIntro: true,
  setShowIntro: (show) => set({ showIntro: show }),
}));