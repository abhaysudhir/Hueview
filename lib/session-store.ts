import { create } from 'zustand';

import { loadLatestSession, persistLatestSession } from './session-storage';
import { AnalysisSession, StyleAudience } from './types';

type SessionStore = {
  currentSession: AnalysisSession | null;
  selectedAudience: StyleAudience | null;
  hasHydrated: boolean;
  setCurrentSession: (session: AnalysisSession) => Promise<void>;
  setSelectedAudience: (audience: StyleAudience) => void;
  hydrateLatestSession: () => Promise<void>;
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
