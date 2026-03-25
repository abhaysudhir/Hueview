import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const appJson = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));

describe('project scaffold', () => {
  it('uses Expo Router as the app entry point', () => {
    expect(packageJson.main).toBe('expo-router/entry');
  });

  it('defines the required quality gate scripts', () => {
    expect(packageJson.scripts.lint).toBe('expo lint');
    expect(packageJson.scripts.typecheck).toBe('tsc --noEmit');
    expect(packageJson.scripts.test).toBe('vitest run');
  });

  it('locks the iOS experience to iphone-first camera usage', () => {
    expect(appJson.expo.orientation).toBe('portrait');
    expect(appJson.expo.ios.supportsTablet).toBe(false);
    expect(appJson.expo.ios.infoPlist.NSCameraUsageDescription).toMatch(/camera/i);
  });

  it('keeps the required native plugins installed in app config', () => {
    expect(appJson.expo.plugins).toEqual(
      expect.arrayContaining([
        'expo-router',
        expect.arrayContaining(['expo-camera']),
        'expo-sqlite',
      ])
    );
  });
});
