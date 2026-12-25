import { createContext, useContext } from 'react';

interface JournoContextType {
    theme: 'light' | 'dark' | 'system';
}

export const JournoContext = createContext<JournoContextType>({
    theme: 'light',
});

export const useJourno = () => useContext(JournoContext);