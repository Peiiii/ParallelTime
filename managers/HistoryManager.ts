import { useHistoryStore } from '../stores/historyStore';
import { fetchParallelHistory } from '../services/geminiService';

export class HistoryManager {
  private fetchTimeout: ReturnType<typeof setTimeout> | null = null;

  /**
   * Selects a year and handles data retrieval (cache vs fetch)
   */
  selectYear = (year: number) => {
    const store = useHistoryStore.getState();
    
    // 1. Optimistic UI update
    store.setSelectedYear(year);

    // 2. Check Cache
    const cache = store.cache;
    if (cache[year]) {
      store.setData(cache[year]);
      store.setLoading(false);
      // Cancel any pending fetches if user switched quickly back to a cached year
      if (this.fetchTimeout) clearTimeout(this.fetchTimeout);
      return;
    }

    // 3. Cache Miss - Fetch Logic
    store.setLoading(true);

    // Debounce strategy
    if (this.fetchTimeout) clearTimeout(this.fetchTimeout);

    this.fetchTimeout = setTimeout(async () => {
      try {
        const result = await fetchParallelHistory(year);
        
        // Ensure we are still on the requested year (handling race conditions)
        const currentYear = useHistoryStore.getState().selectedYear;
        
        if (result && currentYear === year) {
          useHistoryStore.getState().addToCache(year, result);
          useHistoryStore.getState().setData(result);
          useHistoryStore.getState().setLoading(false);
        } else if (!result && currentYear === year) {
           // Handle error/empty case
           useHistoryStore.getState().setLoading(false);
        }
      } catch (error) {
        console.error("HistoryManager Fetch Error:", error);
        useHistoryStore.getState().setLoading(false);
      }
    }, 800);
  }
}