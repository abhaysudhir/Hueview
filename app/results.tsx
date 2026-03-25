import { useEffect } from 'react';
import {
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { getRetailerProductsForColors } from '../lib/retailer-catalog';
import { useSessionStore } from '../lib/session-store';
import { StyleAudience } from '../lib/types';

function getColorHex(color: string): string {
  const colorMap: Record<string, string> = {
    coral: '#ff7f6e',
    apricot: '#f6b37d',
    'warm mint': '#9fd8c0',
    'soft coral': '#f7a08d',
    cream: '#f7eed9',
    'golden beige': '#d7b58a',
    'icy pink': '#f6d3e3',
    berry: '#9e3d63',
    periwinkle: '#8b95e8',
    lavender: '#b697d6',
    'cool navy': '#314b75',
    'rose red': '#c95b73',
    'dusty rose': '#c98e95',
    'sea glass': '#99d4cf',
    'soft teal': '#5ea7a1',
    blush: '#e8b7b3',
    'muted raspberry': '#ad5d72',
    'stone blue': '#7b96b6',
    'butter yellow': '#f0d66f',
    'tomato red': '#d84b3f',
    'light olive': '#9b9d58',
    fuchsia: '#d73aa6',
    'icy blue': '#bfdcf5',
    'blue-violet': '#6a5acd',
    emerald: '#178a67',
    'cool pink': '#df83a5',
    plum: '#7f456a',
    jade: '#2f9c83',
    'balanced teal': '#3d8f92',
    'mid-blue': '#5f83c1',
    rosewood: '#85515c',
    mustard: '#c49a18',
    'warm teal': '#2b8c84',
    olive: '#708238',
    terracotta: '#b25a3c',
    sapphire: '#2458a6',
    raspberry: '#b13c61',
    'icy lilac': '#d6c8ef',
    'orange rust': '#b65e31',
    'yellow khaki': '#b6a15a',
    'crisp white': '#f8f8f3',
    navy: '#223a5e',
    'cool espresso': '#4d3b39',
    'balanced red': '#bb544d',
    'petrol blue': '#355f74',
    'soft plum': '#8d6b86',
    'coral rose': '#d98688',
    pine: '#2f6750',
    chartreuse: '#b7d531',
    'electric orange': '#ff7a1a',
    'chalky gray': '#c8c4bf',
    papaya: '#ee8d5a',
    marigold: '#e0a427',
    turmeric: '#c8911f',
    'warm turquoise': '#39a7a0',
    rust: '#a65236',
    'leaf green': '#5a8b3e',
    'icy baby pink': '#f5dce8',
    'frosted lilac': '#d9d0f0',
    'cool ash gray': '#9ea7af',
    orchid: '#b376c7',
    'cool ruby': '#b03052',
    'teal blue': '#2f7f95',
    amethyst: '#8a63b8',
    'royal blue': '#3e63d3',
    'magenta berry': '#b73d7b',
    'dusty mustard': '#b09142',
    'yellow camel': '#c5a56a',
    'orange peach': '#e8a378',
    watermelon: '#db6973',
    'deep teal': '#1f6f70',
    mulberry: '#7d3d63',
    'balanced cobalt': '#4767c7',
    'warm rose': '#cc7b84',
    'fluoro yellow': '#e6ff3f',
    'overly icy pastels': '#dde7fb',
    'flat beige': '#c7b7a4',
    saffron: '#cb8d17',
    'tangerine red': '#d95a34',
    'forest green': '#2d6b44',
    aubergine: '#5f335d',
    'powder blue': '#bdd8e7',
    'pale gray': '#d2d5d8',
    'royal purple': '#6543b6',
    'cool crimson': '#a82e47',
    'icy white': '#f6f8fb',
    'muddy mustard': '#9a8542',
    'orange tan': '#c88958',
    'yellow olive': '#8e8a45',
    cranberry: '#9d3554',
    'washed lilac': '#c6b7d4',
    espresso: '#4a342b',
    'soft black': '#2e2b2b',
    graphite: '#51575e',
    oat: '#ddd0b4',
    'soft camel': '#b9956d',
    'warm ivory': '#f3e4c8',
    'soft white': '#f7f3eb',
    'dove gray': '#b7bcc2',
    'cool taupe': '#92847f',
    mushroom: '#a69586',
    greige: '#b5a89a',
    sand: '#d1bc98',
    charcoal: '#45474d',
    slate: '#647180',
    taupe: '#9b8579',
    ecru: '#ece1cb',
    cocoa: '#7b5747',
    toffee: '#9a6d4d',
    bronze: '#a26d45',
    'ink navy': '#24344b',
    'cool mocha': '#6c5752',
    mink: '#8b7568',
    'cream taupe': '#c8b4a4',
    'copper brown': '#8e5b42',
    'warm cream': '#f3e5d0',
    'pure black': '#151515',
  };

  return colorMap[color.toLowerCase()] ?? '#cbb8aa';
}

function formatConfidence(confidence: number): string {
  return `${Math.round(confidence * 100)}% confidence`;
}

function getClothingExamples(color: string, audience: StyleAudience): string[] {
  const normalizedColor = color.toLowerCase();

  if (audience === 'women') {
    if (normalizedColor.includes('red') || normalizedColor.includes('coral') || normalizedColor.includes('rose')) {
      return ['slip skirt', 'wrap blouse', 'midi dress'];
    }
    if (normalizedColor.includes('teal') || normalizedColor.includes('blue') || normalizedColor.includes('emerald')) {
      return ['satin blouse', 'bias skirt', 'cropped cardigan'];
    }
    if (normalizedColor.includes('camel') || normalizedColor.includes('taupe') || normalizedColor.includes('cream')) {
      return ['tailored skirt', 'knit top', 'belted coat'];
    }
    return ['midi skirt', 'soft blouse', 'day dress'];
  }

  if (normalizedColor.includes('blue') || normalizedColor.includes('teal')) {
    return ['camp shirt', 'overshirt', 'light knit polo'];
  }
  if (normalizedColor.includes('green') || normalizedColor.includes('olive')) {
    return ['overshirt', 'utility jacket', 'relaxed trousers'];
  }
  return ['oxford shirt', 'knit tee', 'layering jacket'];
}

function getCarefulExplanation(color: string, undertone: string): string {
  const normalizedColor = color.toLowerCase();

  if (normalizedColor.includes('icy') || normalizedColor.includes('silver') || normalizedColor.includes('frost')) {
    return `This shade can read too cold against your ${undertone} profile, so it usually works better in a smaller dose or farther from the face.`;
  }
  if (normalizedColor.includes('orange') || normalizedColor.includes('mustard') || normalizedColor.includes('yellow')) {
    return `This can pull too yellow on you and compete with your undertone, so it is safer as a print, bottom, or accent instead of the main top layer.`;
  }
  if (normalizedColor.includes('black') || normalizedColor.includes('gray') || normalizedColor.includes('charcoal')) {
    return `This can flatten your complexion if it dominates the outfit, so break it up with a softer texture or one of your stronger colors near the face.`;
  }

  return 'This color is not off-limits, but it needs balance. Pair it with one of your stronger colors or keep it away from the face.';
}

export default function ResultsScreen() {
  const router = useRouter();
  const currentSession = useSessionStore((state) => state.currentSession);
  const hasHydrated = useSessionStore((state) => state.hasHydrated);
  const hydrateLatestSession = useSessionStore((state) => state.hydrateLatestSession);

  useEffect(() => {
    if (!hasHydrated) {
      void hydrateLatestSession();
    }
  }, [hasHydrated, hydrateLatestSession]);

  useEffect(() => {
    if (hasHydrated && !currentSession) {
      router.replace('/');
    }
  }, [currentSession, hasHydrated, router]);

  if (!currentSession) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingState}>
          <Text style={styles.loadingText}>Loading your latest analysis...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const retailerProducts = getRetailerProductsForColors(
    currentSession.recommendedColors,
    currentSession.styleAudience
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>Your glow palette</Text>
        <Text style={styles.title}>Prototype picks in your strongest colors.</Text>

        <View style={styles.heroCard}>
          <Image source={{ uri: currentSession.imageUri }} style={styles.heroImage} />
          <View style={styles.profileMeta}>
            <Text style={styles.profileLabel}>
              {currentSession.skinDepth} depth • {currentSession.undertone} undertone
            </Text>
            <Text style={styles.profileSubtext}>
              {formatConfidence(currentSession.confidence)} • lighting {currentSession.lightingStatus}
            </Text>
            <Text style={styles.profileSubtext}>
              Shopping view: {currentSession.styleAudience === 'women' ? 'Women' : 'Men'}
            </Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Retailer picks</Text>
          <Text style={styles.sectionBody}>
            Stored H&amp;M and Zara listings matched to your colors for {currentSession.styleAudience === 'women' ? 'women' : 'men'}.
          </Text>
          <View style={styles.productGrid}>
            {retailerProducts.map((product) => (
              <Pressable
                key={product.id}
                accessibilityRole="button"
                onPress={() => {
                  void Linking.openURL(product.url);
                }}
                style={styles.productCard}
              >
                <View style={styles.productImageFrame}>
                  <Image source={{ uri: product.imageUrl }} style={styles.productImage} />
                  {product.sponsored ? (
                    <View style={styles.sponsoredBadge}>
                      <Text style={styles.sponsoredBadgeText}>Sponsored</Text>
                    </View>
                  ) : null}
                </View>
                <Text style={styles.productBrand}>{product.retailer}</Text>
                <Text style={styles.productTitle}>{product.title}</Text>
                <View style={styles.colorRow}>
                  <View
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: getColorHex(product.requestedColor) },
                    ]}
                  />
                  <Text style={styles.productColor}>{product.requestedColor}</Text>
                </View>
                <Text style={styles.productMeta}>{product.category} • {product.colorLabel}</Text>
                <Text style={styles.productPrice}>{product.price}</Text>
                <Text style={styles.productLink}>Open listing</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <ColorSection
          title="Best colors"
          items={currentSession.recommendedColors}
          audience={currentSession.styleAudience}
          mode="best"
          undertone={currentSession.undertone}
        />
        <ColorSection
          title="Use carefully"
          items={currentSession.avoidColors}
          audience={currentSession.styleAudience}
          mode="careful"
          undertone={currentSession.undertone}
        />
        <ColorSection
          title="Neutral basics"
          items={currentSession.neutralBasics}
          audience={currentSession.styleAudience}
          mode="neutral"
          undertone={currentSession.undertone}
        />

        <View style={styles.whyCard}>
          <Text style={styles.sectionTitle}>Why these work</Text>
          <Text style={styles.sectionBody}>{currentSession.explanation}</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/camera')}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>Retake Selfie</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function ColorSection({
  title,
  items,
  audience,
  mode,
  undertone,
}: {
  title: string;
  items: string[];
  audience: StyleAudience;
  mode: 'best' | 'careful' | 'neutral';
  undertone: string;
}) {
  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.colorCardStack}>
        {items.map((item) => (
          <View key={item} style={styles.colorCard}>
            <View style={styles.colorLabelRow}>
              <View style={[styles.colorSwatchLarge, { backgroundColor: getColorHex(item) }]} />
              <Text style={styles.colorLabel}>{item}</Text>
            </View>
            <Text style={styles.sectionBody}>
              Try it in a {getClothingExamples(item, audience).join(', ')}.
            </Text>
            {mode === 'best' ? (
              <Text style={styles.bestNote}>
                This is a strong near-face color and should carry the outfit well.
              </Text>
            ) : null}
            {mode === 'careful' ? (
              <Text style={styles.carefulNote}>{getCarefulExplanation(item, undertone)}</Text>
            ) : null}
            {mode === 'neutral' ? (
              <Text style={styles.neutralNote}>
                Use this as a base piece, then layer one of your stronger colors over it.
              </Text>
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f3ee',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 18,
  },
  loadingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6e5145',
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
    fontSize: 31,
    lineHeight: 35,
    fontWeight: '800',
    color: '#28140e',
  },
  heroCard: {
    gap: 14,
    borderRadius: 28,
    backgroundColor: '#fff1e8',
    padding: 16,
  },
  heroImage: {
    height: 260,
    borderRadius: 20,
  },
  profileMeta: {
    gap: 4,
  },
  profileLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#28140e',
    textTransform: 'capitalize',
  },
  profileSubtext: {
    fontSize: 14,
    color: '#6e5145',
  },
  sectionCard: {
    gap: 12,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#28140e',
  },
  sectionBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6e5145',
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  productCard: {
    width: '47%',
    gap: 6,
  },
  productImageFrame: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 18,
    backgroundColor: '#f2e5dc',
  },
  productImage: {
    height: 170,
    width: '100%',
  },
  sponsoredBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    borderRadius: 999,
    backgroundColor: '#161616',
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  sponsoredBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#ffffff',
    textTransform: 'uppercase',
  },
  productBrand: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: '#8e6a59',
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#28140e',
  },
  productColor: {
    fontSize: 14,
    color: '#6e5145',
    textTransform: 'capitalize',
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorSwatch: {
    width: 14,
    height: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d8c7bc',
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#28140e',
  },
  productMeta: {
    fontSize: 12,
    color: '#8e6a59',
    textTransform: 'capitalize',
  },
  productLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2f140c',
  },
  colorCardStack: {
    gap: 12,
  },
  colorCard: {
    gap: 8,
    borderRadius: 18,
    backgroundColor: '#fff7f2',
    padding: 14,
  },
  colorLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#28140e',
    textTransform: 'capitalize',
  },
  colorLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  colorSwatchLarge: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d8c7bc',
  },
  whyCard: {
    gap: 10,
    borderRadius: 24,
    backgroundColor: '#fff1e8',
    padding: 16,
  },
  bestNote: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6c4a3c',
  },
  carefulNote: {
    fontSize: 14,
    lineHeight: 20,
    color: '#8a4135',
  },
  neutralNote: {
    fontSize: 14,
    lineHeight: 20,
    color: '#5e534b',
  },
  primaryButton: {
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#2f140c',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff8f4',
  },
});
