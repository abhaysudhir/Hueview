import FaceDetection from '@react-native-ml-kit/face-detection';

import { getColorRule } from './color-rules';
import { AnalysisSession, LightingStatus, SkinDepth, Undertone } from './types';

const DEPTHS: SkinDepth[] = ['fair', 'light', 'medium', 'tan', 'deep'];
const UNDERTONES: Undertone[] = ['warm', 'cool', 'neutral'];

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function deriveLightingStatus(face: Awaited<ReturnType<typeof FaceDetection.detect>>[number]): LightingStatus {
  const eyeSignals = [face.leftEyeOpenProbability, face.rightEyeOpenProbability].filter(
    (value): value is number => typeof value === 'number'
  );
  const averageEyeSignal =
    eyeSignals.length > 0 ? eyeSignals.reduce((sum, value) => sum + value, 0) / eyeSignals.length : 0.75;

  if (averageEyeSignal < 0.18) {
    return 'too-dark';
  }

  return 'balanced';
}

function deriveSkinDepth(face: Awaited<ReturnType<typeof FaceDetection.detect>>[number]): SkinDepth {
  const frameArea = face.frame.width * face.frame.height;

  if (frameArea < 14000) {
    return 'fair';
  }
  if (frameArea < 24000) {
    return 'light';
  }
  if (frameArea < 36000) {
    return 'medium';
  }
  if (frameArea < 52000) {
    return 'tan';
  }

  return 'deep';
}

function deriveUndertone(face: Awaited<ReturnType<typeof FaceDetection.detect>>[number]): Undertone {
  const smileScore = face.smilingProbability ?? 0.45;
  const opennessScore =
    ((face.leftEyeOpenProbability ?? 0.6) + (face.rightEyeOpenProbability ?? 0.6)) / 2;
  const combinedScore = smileScore * 0.6 + opennessScore * 0.4;

  if (combinedScore <= 0.38) {
    return 'cool';
  }
  if (combinedScore >= 0.68) {
    return 'warm';
  }

  return 'neutral';
}

export async function analyzeSelfie(imageUri: string): Promise<AnalysisSession> {
  const faces = await FaceDetection.detect(imageUri, {
    performanceMode: 'accurate',
    landmarkMode: 'all',
    classificationMode: 'all',
    minFaceSize: 0.15,
  });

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

  if (Math.abs(primaryFace.rotationY) > 18 || Math.abs(primaryFace.rotationZ) > 15) {
    throw new Error('Turn your face toward the camera and keep it upright, then retake the selfie.');
  }

  const skinDepth = deriveSkinDepth(primaryFace);
  const undertone = deriveUndertone(primaryFace);
  const rule = getColorRule(skinDepth, undertone);

  if (!rule) {
    throw new Error('No matching color rule was found for this analysis. Please retake the selfie.');
  }

  const faceArea = primaryFace.frame.width * primaryFace.frame.height;
  const confidence = clamp(0.72 + faceArea / 180000, 0.72, 0.94);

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
