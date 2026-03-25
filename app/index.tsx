import { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Link, useRouter } from 'expo-router';

import { useSessionStore } from '../lib/session-store';

export default function HomeScreen() {
  const router = useRouter();
  const currentSession = useSessionStore((state) => state.currentSession);
  const selectedAudience = useSessionStore((state) => state.selectedAudience);
  const setSelectedAudience = useSessionStore((state) => state.setSelectedAudience);
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const hydrateLatestSession = useSessionStore((state) => state.hydrateLatestSession);

  useEffect(() => {
    if (!hasHydrated) {
      void hydrateLatestSession();
    }
  }, [hasHydrated, hydrateLatestSession]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.shell}>
        <Text style={styles.eyebrow}>Hueview</Text>
        <Text style={styles.title}>Find clothing colors that lift your complexion.</Text>
        <Text style={styles.body}>
          Take a selfie, estimate skin depth and undertone locally, and get a focused clothing
          palette with clear reasons behind it.
        </Text>

        <View style={styles.selectorCard}>
          <Text style={styles.cardTitle}>Shop for</Text>
          <View style={styles.selectorRow}>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedAudience('women')}
              style={[
                styles.selectorOption,
                selectedAudience === 'women' && styles.selectorOptionActive,
              ]}
            >
              <Text
                style={[
                  styles.selectorOptionText,
                  selectedAudience === 'women' && styles.selectorOptionTextActive,
                ]}
              >
                Women
              </Text>
              <Text style={styles.selectorHelper}>Skirts, dresses, blouses</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setSelectedAudience('men')}
              style={[
                styles.selectorOption,
                selectedAudience === 'men' && styles.selectorOptionActive,
              ]}
            >
              <Text
                style={[
                  styles.selectorOptionText,
                  selectedAudience === 'men' && styles.selectorOptionTextActive,
                ]}
              >
                Men
              </Text>
              <Text style={styles.selectorHelper}>Shirts, overshirts, layers</Text>
            </Pressable>
          </View>
        </View>

        <Link href="/camera" asChild>
          <Pressable accessibilityRole="button" style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Start Analysis</Text>
          </Pressable>
        </Link>

        <Text style={styles.helperText}>
          One clear face, even light, and no heavy filters will produce the best result.
        </Text>

        {currentSession ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/results')}
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryButtonText}>View Latest Result</Text>
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fbf2ea',
  },
  shell: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 18,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: '#8e4f2a',
  },
  title: {
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '800',
    color: '#28140e',
  },
  body: {
    fontSize: 17,
    lineHeight: 26,
    color: '#5d4034',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#28140e',
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6e5145',
  },
  selectorCard: {
    gap: 10,
  },
  selectorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  selectorOption: {
    flex: 1,
    gap: 6,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#e2c5b4',
    backgroundColor: '#fff7f1',
    padding: 16,
  },
  selectorOptionActive: {
    borderColor: '#2f140c',
    backgroundColor: '#f3dfd0',
  },
  selectorOptionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#513428',
  },
  selectorOptionTextActive: {
    color: '#2f140c',
  },
  selectorHelper: {
    fontSize: 13,
    lineHeight: 18,
    color: '#8e6a59',
  },
  primaryButton: {
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#2f140c',
    paddingHorizontal: 22,
    paddingVertical: 16,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff8f4',
  },
  helperText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8e6a59',
  },
  secondaryButton: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d7b19b',
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#7a462d',
  },
});
