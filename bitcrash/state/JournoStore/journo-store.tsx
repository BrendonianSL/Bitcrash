import { create } from 'zustand';
import { JournoStore } from './_types/journo-store-types'
import type { Theme } from './_types/journo-store-types';

/** Provides The Journo Store To The Component Tree. */
const useJournoStore = create<JournoStore>((set) => ({
    theme: 'light',
    /**
     * Updates the active theme.
     * @param theme - The theme to switch to.
     */
    setTheme: (theme: Theme) => set((state) => ({ theme: theme })),
}))

export default useJournoStore;