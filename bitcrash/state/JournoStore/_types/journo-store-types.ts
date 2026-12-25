export type Theme = 'light' | 'dark' | 'system';

/** Interface Casting For The Zustand Store.  */
export interface JournoStore {
    /** Active Theme Of The Application. Defaults To Light. */
    theme: Theme;
    /** Updates The Active Theme Of The Application */
    setTheme: (theme: Theme) => void;
}