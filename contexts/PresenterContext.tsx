import React, { createContext, ReactNode } from 'react';
import { AppPresenter } from '../presenters/AppPresenter';

export const PresenterContext = createContext<AppPresenter | null>(null);

// Singleton instance
const presenter = new AppPresenter();

export const PresenterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <PresenterContext.Provider value={presenter}>
      {children}
    </PresenterContext.Provider>
  );
};