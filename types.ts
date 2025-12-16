
export interface HistoricalEvent {
  region: string;     // e.g. "Tang Empire", "Mayan Civilization", "Abbasid Caliphate"
  headline: string;
  description: string;
  culturalNote?: string;
  tag: string;        // e.g. "East Asia", "Mesoamerica", "Europe"
  emoji?: string;     // Visual anchor e.g. "⚔️", "📜", "👑"
  keywords?: string[]; // Quick tags for scanning e.g. ["War", "Technology"]
}

export interface ParallelMoment {
  year: number;
  summary: string;
  events: HistoricalEvent[]; 
}

export interface TimePoint {
  year: number;
  label: string; 
  eraName?: string; 
}
