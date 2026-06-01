import * as FileSystem from 'expo-file-system/legacy';

import { AnalysisSession } from './types';

const STORAGE_DIRECTORY = `${FileSystem.documentDirectory ?? ''}hueview/`;
const SESSION_FILE = `${STORAGE_DIRECTORY}latest-analysis.json`;

export async function persistLatestSession(session: AnalysisSession): Promise<void> {
  if (!FileSystem.documentDirectory) {
    return;
  }

  try {
    await FileSystem.makeDirectoryAsync(STORAGE_DIRECTORY, { intermediates: true });
    await FileSystem.writeAsStringAsync(SESSION_FILE, JSON.stringify(session));
  } catch (error) {
    console.error('Failed to persist session:', error);
  }
}

export async function loadLatestSession(): Promise<AnalysisSession | null> {
  if (!FileSystem.documentDirectory) {
    return null;
  }

  try {
    const info = await FileSystem.getInfoAsync(SESSION_FILE);
    if (!info.exists) {
      return null;
    }

    const raw = await FileSystem.readAsStringAsync(SESSION_FILE);
    return JSON.parse(raw) as AnalysisSession;
  } catch (error) {
    console.error('Failed to load session:', error);
    return null;
  }
}
