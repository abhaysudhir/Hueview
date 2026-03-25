import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SaveFormat, manipulateAsync } from 'expo-image-manipulator';
import { useRouter } from 'expo-router';

import { analyzeSelfie } from '../lib/analysis';
import { useSessionStore } from '../lib/session-store';

type CameraStage = 'permission' | 'live' | 'preview' | 'analyzing' | 'failed';

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export default function CameraScreen() {
  const router = useRouter();
  const cameraRef = useRef<CameraView | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraStage, setCameraStage] = useState<CameraStage>('permission');
  const [capturedUri, setCapturedUri] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const selectedAudience = useSessionStore((state) => state.selectedAudience);
  const setCurrentSession = useSessionStore((state) => state.setCurrentSession);

  const isPermissionGranted = permission?.granted ?? false;
  const showPermissionPrompt = !permission || !isPermissionGranted;

  async function handleTakePicture() {
    const picture = await cameraRef.current?.takePictureAsync({
      quality: 0.7,
      skipProcessing: false,
    });

    if (!picture?.uri) {
      setErrorMessage('The camera did not return a photo. Please try again.');
      setCameraStage('failed');
      return;
    }

    const normalizedImage = await manipulateAsync(picture.uri, [], {
      compress: 0.9,
      format: SaveFormat.JPEG,
    });

    setCapturedUri(normalizedImage.uri);
    setErrorMessage(null);
    setCameraStage('preview');
  }

  function handleRetake() {
    setCapturedUri(null);
    setErrorMessage(null);
    setCameraStage('live');
  }

  async function handleAnalyze() {
    if (!capturedUri) {
      return;
    }

    setErrorMessage(null);
    setCameraStage('analyzing');

    try {
      const [session] = await Promise.all([analyzeSelfie(capturedUri), delay(900)]);
      await setCurrentSession({
        ...session,
        styleAudience: selectedAudience ?? 'women',
      });
      router.push('/results');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Analysis failed. Please retake the selfie.');
      setCameraStage('failed');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>Selfie capture</Text>
        <Text style={styles.title}>Take a clear, front-facing photo.</Text>
        <Text style={styles.body}>
          Use even light, keep one face in frame, and remove strong filters before analysis.
        </Text>

        {showPermissionPrompt ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Camera permission required</Text>
            <Text style={styles.cardBody}>
              Hueview needs camera access to capture a new selfie for local analysis.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={async () => {
                const nextPermission = await requestPermission();
                setCameraStage(nextPermission.granted ? 'live' : 'permission');
              }}
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>Allow Camera</Text>
            </Pressable>
          </View>
        ) : null}

        {isPermissionGranted && (cameraStage === 'permission' || cameraStage === 'live') ? (
          <View style={styles.cameraCard}>
            <CameraView ref={cameraRef} facing="front" style={styles.cameraPreview} />
            <Pressable accessibilityRole="button" onPress={handleTakePicture} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Capture Selfie</Text>
            </Pressable>
          </View>
        ) : null}

        {capturedUri && (cameraStage === 'preview' || cameraStage === 'analyzing' || cameraStage === 'failed') ? (
          <View style={styles.card}>
            <Image source={{ uri: capturedUri }} style={styles.previewImage} />
            <Text style={styles.cardTitle}>Review your selfie</Text>
            <Text style={styles.cardBody}>
              Make sure your face is centered and the lighting looks natural before analysis.
            </Text>

            {cameraStage === 'analyzing' ? (
              <View style={styles.loadingCard}>
                <View style={styles.loadingBadge}>
                  <ActivityIndicator color="#fff8f4" />
                </View>
                <Text style={styles.loadingTitle}>Analyzing your selfie</Text>
                <Text style={styles.inlineStatusText}>
                  Checking face position, reading your color profile, and building your prototype picks.
                </Text>
              </View>
            ) : (
              <View style={styles.actionsRow}>
                <Pressable accessibilityRole="button" onPress={handleRetake} style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Retake</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={handleAnalyze} style={styles.primaryButtonCompact}>
                  <Text style={styles.primaryButtonText}>Analyze Selfie</Text>
                </Pressable>
              </View>
            )}
          </View>
        ) : null}

        {cameraStage === 'failed' && errorMessage ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Retake needed</Text>
            <Text style={styles.errorBody}>{errorMessage}</Text>
            <Pressable accessibilityRole="button" onPress={handleRetake} style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Try Again</Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff9f5',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 18,
  },
  eyebrow: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: '#8e4f2a',
  },
  title: {
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '800',
    color: '#28140e',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5d4034',
  },
  card: {
    gap: 12,
    borderRadius: 24,
    backgroundColor: '#fff1e8',
    padding: 16,
  },
  cameraCard: {
    gap: 16,
  },
  cameraPreview: {
    height: 460,
    overflow: 'hidden',
    borderRadius: 32,
  },
  previewImage: {
    height: 360,
    borderRadius: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#28140e',
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6e5145',
  },
  primaryButton: {
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#2f140c',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  primaryButtonCompact: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#2f140c',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff8f4',
  },
  secondaryButton: {
    flex: 1,
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d7b19b',
    backgroundColor: '#fff9f5',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#7a462d',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  loadingCard: {
    alignItems: 'center',
    gap: 10,
    borderRadius: 22,
    backgroundColor: '#f5e3d7',
    paddingHorizontal: 18,
    paddingVertical: 22,
  },
  loadingBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 52,
    height: 52,
    borderRadius: 999,
    backgroundColor: '#2f140c',
  },
  loadingTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#28140e',
  },
  inlineStatusText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#7a462d',
    textAlign: 'center',
  },
  errorCard: {
    gap: 12,
    borderRadius: 24,
    backgroundColor: '#fff0ef',
    padding: 16,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#7e1e14',
  },
  errorBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#8a4135',
  },
});
