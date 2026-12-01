import { createContext, useContext } from 'react';

// Shared app state: signed-in user, cart, toasts and drawer controls.
export const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);
