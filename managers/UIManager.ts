import { useUIStore } from '../stores/uiStore';

export class UIManager {
  showIntro = () => {
    useUIStore.getState().setShowIntro(true);
  }

  hideIntro = () => {
    useUIStore.getState().setShowIntro(false);
  }
}