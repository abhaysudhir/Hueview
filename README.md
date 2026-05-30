# Hueview

Hueview is an iPhone-first Expo Router app that analyzes a selfie locally, estimates a rough skin-depth and undertone profile, and recommends clothing colors plus retailer picks.

## Tech Stack

- Expo SDK 55
- React Native
- Expo Router
- TypeScript
- Zustand
- `@react-native-ml-kit/face-detection`

## What The App Does

- captures a selfie with the front camera
- runs on-device face detection
- derives a heuristic skin profile
- maps that profile to a clothing color palette
- shows color swatches, best colors, careful-use colors, and neutrals
- shows retailer cards backed by local JSON data generated from CSV files

## Confidence Score

Face detection confidence is measured by the ML Kit detector. Low-light conditions or partial face visibility may lower confidence. Results are most accurate with:
- Front-facing selfie
- Well-lit environment
- Face centered and fully visible
- Phone held 8-12 inches from face

If confidence is low, app will prompt for a retry.

## App Color Palette

The UI uses a warm neutral palette with dark espresso accents, designed to feel approachable and complement diverse skin tones during color analysis.

**Core UI colors:**

- background: `#fbf2ea` — main screen background, warm cream
- secondary background: `#fff9f5` — elevated surface, very light
- card background: `#fff7f1` — content cards
- soft card / highlight: `#fff1e8` — hover/selected states
- active chip background: `#f3dfd0` — active selection, warm beige
- primary text: `#28140e` — dark espresso, highest contrast
- body text: `#5d4034` — readable brown
- muted text: `#8e6a59` — secondary/disabled text
- accent text: `#8e4f2a` — highlights, warnings
- primary button / dark accent: `#2f140c` — strong emphasis
- border: `#d7b19b` — subtle dividers

**Result swatches:** Generated dynamically in [app/results.tsx](app/results.tsx) based on detected skin profile. Palette maps undertone (cool/warm/neutral) to seasonal color recommendations.

Palette swatches for analysis results are defined in [app/results.tsx](app/results.tsx) through the `getColorHex` map.

## Project Structure

- [app/index.tsx](app/index.tsx): home screen
- [app/camera.tsx](app/camera.tsx): capture and analysis flow
- [app/results.tsx](app/results.tsx): palette and retailer results
- [lib/analysis.ts](lib/analysis.ts): selfie analysis heuristics
- [lib/color-rules.ts](lib/color-rules.ts): palette rule dataset
- [lib/retailer-catalog.json](lib/retailer-catalog.json): stored retailer listings
- [lib/retailer-catalog.ts](lib/retailer-catalog.ts): retailer lookup logic

## Prerequisites

- **Node.js**: v18+ (LTS recommended)
- **npm**: v8+ or **yarn**
- **Expo CLI**: `npm install -g expo-cli` or use `npx expo`
- **iOS build**: Xcode 15.0+ with Command Line Tools (`xcode-select --install`)
- **iOS Simulator** or **physical iPhone** with iOS 14.0+
- **CocoaPods**: `sudo gem install cocoapods`

Verify setup with:
```bash
node --version
npm --version
xcode-select --version
pod --version
```

## Install

```bash
npm install
```

If you encounter Expo doctor warnings, run:
```bash
npx expo-doctor --fix-all
```

## Run In Development

Start the Expo dev server:

```bash
npm start
```

Platform shortcuts:

```bash
npm run ios
npm run android
npm run web
```

## iPhone Setup

This app uses `@react-native-ml-kit/face-detection`, so the real iPhone flow requires a native build.

If native iOS files are not generated yet:

```bash
npx expo prebuild --platform ios
npx pod-install
```

Then build and run on a plugged-in iPhone:

```bash
npx expo run:ios --device
```

If you want a standalone release build without Metro, use:

```bash
xcodebuild -workspace ios/SkinPaletteGlow.xcworkspace -scheme SkinPaletteGlow -configuration Release -destination id=YOUR_DEVICE_ID build
xcrun devicectl device install app --device YOUR_DEVICE_ID ~/Library/Developer/Xcode/DerivedData/SkinPaletteGlow-*/Build/Products/Release-iphoneos/SkinPaletteGlow.app
xcrun devicectl device process launch --device YOUR_DEVICE_ID com.anonymous.skin-palette-glow
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm test
npx expo-doctor
npx expo export --platform ios
```

## Retailer Catalog Data

The app now uses a local JSON catalog generated from CSV files.

Source files:

- `Information FOR AP COMP SCI NEW - Female.csv`
- `Information FOR AP COMP SCI NEW - Male.csv`

Generated app data:

- [lib/retailer-catalog.json](/Users/abhays/Desktop/CSProj/lib/retailer-catalog.json)


## Troubleshooting

**Metro bundler errors**: Clear cache with `npx expo start --clear`

**ML Kit face detection not working**: Ensure native iOS build is complete with `npx expo prebuild --platform ios` and `npx pod-install`

**Pod install failures**: Try `rm -rf ios/Pods ios/Podfile.lock` then rerun `npx pod-install`

**Memory issues on older devices**: App loads retailer JSON on startup. Monitor `lib/retailer-catalog.ts` if scale grows beyond current CSV datasets.

**Type errors after dependency updates**: Run `npm install` and `npm run typecheck` to verify TypeScript

## Submission Notes

- app name in UI: `Hueview`
- Expo entry point: `expo-router/entry`
- orientation: portrait
- iOS target: iPhone-first, `supportsTablet: false`
- face analysis is heuristic and on-device
- retailer picks are stored local data, not live retailer API responses
