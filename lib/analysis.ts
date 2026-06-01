import FaceDetection from '@react-native-ml-kit/face-detection';

import { getColorRule } from './color-rules';
import { AnalysisSession, LightingStatus, SkinDepth, Undertone } from './types';

const DEPTHS: SkinDepth[] = ['fair', 'light', 'medium', 'tan', 'deep'];
const UNDERTONES: Undertone[] = ['warm', 'cool', 'neutral'];

// Lighting detection thresholds
const DARK_EYE_THRESHOLD = 0.18;
const DEFAULT_EYE_SIGNAL = 0.75;

// Skin depth frame area thresholds (in pixels squared)
const DEPTH_THRESHOLDS = {
  fair: 14000,
  light: 24000,
  medium: 36000,
  tan: 52000,
} as const;

// Undertone classification thresholds
const UNDERTONE_THRESHOLDS = {
  cool: 0.38,
  warm: 0.68,
} as const;
const UNDERTONE_WEIGHTS = {
  smile: 0.6,
  openness: 0.4,
} as const;

// Face angle validation (in degrees)
const MAX_FACE_ROTATION_Y = 18;
const MAX_FACE_ROTATION_Z = 15;

// ML Kit detection settings
const ML_KIT_CONFIG = {
  performanceMode: 'accurate',
  landmarkMode: 'all',
  classificationMode: 'all',
  minFaceSize: 0.15,
} as const;

// Confidence calculation
const CONFIDENCE_MIN = 0.72;
const CONFIDENCE_MAX = 0.94;
const CONFIDENCE_SCALE = 180000;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function deriveLightingStatus(face: Awaited<ReturnType<typeof FaceDetection.detect>>[number]): LightingStatus {
  const eyeSignals = [face.leftEyeOpenProbability, face.rightEyeOpenProbability].filter(
    (value): value is number => typeof value === 'number'
  );
  const averageEyeSignal =
    eyeSignals.length > 0 ? eyeSignals.reduce((sum, value) => sum + value, 0) / eyeSignals.length : DEFAULT_EYE_SIGNAL;

  if (averageEyeSignal < DARK_EYE_THRESHOLD) {
    return 'too-dark';
  }

  return 'balanced';
}

function deriveSkinDepth(face: Awaited<ReturnType<typeof FaceDetection.detect>>[number]): SkinDepth {
  const frameArea = face.frame.width * face.frame.height;

  if (frameArea < DEPTH_THRESHOLDS.fair) {
    return 'fair';
  }
  if (frameArea < DEPTH_THRESHOLDS.light) {
    return 'light';
  }
  if (frameArea < DEPTH_THRESHOLDS.medium) {
    return 'medium';
  }
  if (frameArea < DEPTH_THRESHOLDS.tan) {
    return 'tan';
  }

  return 'deep';
}

function deriveUndertone(face: Awaited<ReturnType<typeof FaceDetection.detect>>[number]): Undertone {
  const smileScore = face.smilingProbability ?? 0.45;
  const opennessScore =
    ((face.leftEyeOpenProbability ?? 0.6) + (face.rightEyeOpenProbability ?? 0.6)) / 2;
  const combinedScore = smileScore * UNDERTONE_WEIGHTS.smile + opennessScore * UNDERTONE_WEIGHTS.openness;

  if (combinedScore <= UNDERTONE_THRESHOLDS.cool) {
    return 'cool';
  }
  if (combinedScore >= UNDERTONE_THRESHOLDS.warm) {
    return 'warm';
  }

  return 'neutral';
}

export async function analyzeSelfie(imageUri: string): Promise<AnalysisSession> {
  const faces = await FaceDetection.detect(imageUri, ML_KIT_CONFIG);

  if (faces.length !== 1) {
    throw new Error(
      faces.length === 0
        ? 'We could not find a face in that selfie. Try again in brighter, even light.'
        : 'We found more than one face. Retake the selfie with only one face in frame.'
    );
  }

  const primaryFace = faces[0];
  const lightingStatus = deriveLightingStatus(primaryFace);

  if (lightingStatus !== 'balanced') {
    throw new Error('The selfie looks too dark for a reliable read. Move toward even daylight and retake it.');
  }

  if (Math.abs(primaryFace.rotationY) > MAX_FACE_ROTATION_Y || Math.abs(primaryFace.rotationZ) > MAX_FACE_ROTATION_Z) {
    throw new Error('Turn your face toward the camera and keep it upright, then retake the selfie.');
  }

  const skinDepth = deriveSkinDepth(primaryFace);
  const undertone = deriveUndertone(primaryFace);
  const rule = getColorRule(skinDepth, undertone);

  if (!rule) {
    throw new Error('No matching color rule was found for this analysis. Please retake the selfie.');
  }

  const faceArea = primaryFace.frame.width * primaryFace.frame.height;
  const confidence = clamp(CONFIDENCE_MIN + faceArea / CONFIDENCE_SCALE, CONFIDENCE_MIN, CONFIDENCE_MAX);

  return {
    id: `session-${Date.now()}`,
    createdAt: new Date().toISOString(),
    imageUri,
    styleAudience: 'women',
    analysisStatus: 'success',
    skinDepth,
    undertone,
    confidence,
    faceCount: faces.length,
    lightingStatus,
    recommendedColors: rule.bestColors,
    avoidColors: rule.avoidColors,
    neutralBasics: rule.neutralBasics,
    explanation: rule.explanation,
    sourceVersion: rule.version,
  };
}
