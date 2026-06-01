/** Estimated skin depth classification based on frame area heuristic */
export type SkinDepth = 'fair' | 'light' | 'medium' | 'tan' | 'deep';

/** Estimated undertone classification from facial expression heuristics */
export type Undertone = 'warm' | 'cool' | 'neutral';

/** Lighting quality assessment from eye openness */
export type LightingStatus = 'balanced' | 'too-dark' | 'overexposed';

/** State of the analysis workflow */
export type AnalysisStatus = 'idle' | 'analyzing' | 'success' | 'failed';

/** Target demographic for clothing recommendations */
export type StyleAudience = 'women' | 'men';

/** Color recommendation rule mapped to skin depth + undertone profile */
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

/** Complete analysis result from a single selfie */
export type AnalysisSession = {
  /** Unique session identifier */
  id: string;
  /** ISO timestamp of analysis */
  createdAt: string;
  /** File URI to the source selfie image */
  imageUri: string;
  /** Target style audience for recommendations */
  styleAudience: StyleAudience;
  /** Current workflow status */
  analysisStatus: AnalysisStatus;
  /** Estimated skin depth from heuristic */
  skinDepth: SkinDepth;
  /** Estimated undertone from heuristic */
  undertone: Undertone;
  /** Confidence score (0-1) based on face detection quality */
  confidence: number;
  /** Count of faces detected in image */
  faceCount: number;
  /** Lighting quality assessment */
  lightingStatus: LightingStatus;
  /** Best colors for this skin profile */
  recommendedColors: string[];
  /** Colors to avoid */
  avoidColors: string[];
  /** Neutral basics suitable for any skin depth/undertone */
  neutralBasics: string[];
  /** Plain-language explanation of the analysis */
  explanation: string;
  /** Version of the color rule set used */
  sourceVersion: string;
};
