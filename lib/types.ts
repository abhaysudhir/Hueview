export type SkinDepth = 'fair' | 'light' | 'medium' | 'tan' | 'deep';

export type Undertone = 'warm' | 'cool' | 'neutral';

export type LightingStatus = 'balanced' | 'too-dark' | 'overexposed';

export type AnalysisStatus = 'idle' | 'analyzing' | 'success' | 'failed';

export type StyleAudience = 'women' | 'men';

export type ColorRule = {
  id: string;
  depth: SkinDepth;
  undertone: Undertone;
  bestColors: string[];
  avoidColors: string[];
  neutralBasics: string[];
  explanation: string;
  sourceLabels: string[];
  sourceUrls: string[];
  version: string;
};

export type AnalysisSession = {
  id: string;
  createdAt: string;
  imageUri: string;
  styleAudience: StyleAudience;
  analysisStatus: AnalysisStatus;
  skinDepth: SkinDepth;
  undertone: Undertone;
  confidence: number;
  faceCount: number;
  lightingStatus: LightingStatus;
  recommendedColors: string[];
  avoidColors: string[];
  neutralBasics: string[];
  explanation: string;
  sourceVersion: string;
};
