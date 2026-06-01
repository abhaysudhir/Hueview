import { create } from 'zustand';

import { loadLatestSession, persistLatestSession } from './session-storage';
import { AnalysisSession, StyleAudience } from './types';

/** Zustand store for managing the current analysis session and UI state */
type SessionStore = {
  /** Current analysis session, null if none loaded */
  currentSession: AnalysisSession | null;
  /** Selected style audience for recommendations */
  selectedAudience: StyleAudience | null;
  /** Whether the store has loaded from persistent storage */
  hasHydrated: boolean;
  /** Set current session and persist to disk */
  setCurrentSession: (session: AnalysisSession) => Promise<void>;
  /** Update the selected audience for recommendations */
  setSelectedAudience: (audience: StyleAudience) => void;
  /** Load the latest session from persistent storage */
  hydrateLatestSession: () => Promise<void>;
  /** Clear current session from memory */
  clearCurrentSession: () => void;
};

export const useSessionStore = create<SessionStore>((set) => ({
  currentSession: null,
  selectedAudience: 'women',
  hasHydrated: false,
  async setCurrentSession(session) {
    set({ currentSession: session });
    await persistLatestSession(session);
  },
  setSelectedAudience(audience) {
    set({ selectedAudience: audience });
  },
  async hydrateLatestSession() {
    const latestSession = await loadLatestSession();
    set({
      currentSession: latestSession,
      selectedAudience: latestSession?.styleAudience ?? 'women',
      hasHydrated: true,
    });
  },
  clearCurrentSession() {
    set({ currentSession: null });
  },
}));
