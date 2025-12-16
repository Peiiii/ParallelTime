import { create } from 'zustand';
import { ParallelMoment } from '../types';
import { INITIAL_DATA } from '../constants';

interface HistoryState {
  selectedYear: number;
  data: ParallelMoment | null;
  loading: boolean;
  cache: Record<number, ParallelMoment>;
  
  // Actions
  setSelectedYear: (year: number) => void;
  setData: (data: ParallelMoment | null) => void;
  setLoading: (loading: boolean) => void;
  addToCache: (year: number, data: ParallelMoment) => void;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  selectedYear: 751,
  data: INITIAL_DATA[751] || null,
  loading: false,
  cache: INITIAL_DATA,

  setSelectedYear: (year) => set({ selectedYear: year }),
  setData: (data) => set({ data }),
  setLoading: (loading) => set({ loading }),
  addToCache: (year, data) => set((state) => ({ 
    cache: { ...state.cache, [year]: data } 
  })),
}));