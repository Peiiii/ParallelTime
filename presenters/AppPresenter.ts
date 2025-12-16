import { HistoryManager } from '../managers/HistoryManager';
import { UIManager } from '../managers/UIManager';

export class AppPresenter {
  history = new HistoryManager();
  ui = new UIManager();
}