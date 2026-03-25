import { ColorRule, SkinDepth, Undertone } from './types';

const SOURCE_LABELS = ['Healthline', 'Stitch Fix'];
const SOURCE_URLS = [
  'https://www.healthline.com/health/beauty-skin-care/skin-undertones',
  'https://www.stitchfix.com/women/blog/ask-a-stylist/which-colors-look-best-on-me/',
];

const VERSION = '2026-03-v1';

export const COLOR_RULES: ColorRule[] = [
  {
    id: 'fair-warm',
    depth: 'fair',
    undertone: 'warm',
    bestColors: ['peach', 'apricot', 'warm mint', 'soft coral', 'cream', 'golden beige'],
    avoidColors: ['icy silver', 'blue magenta', 'stark black'],
    neutralBasics: ['oat', 'soft camel', 'warm ivory'],
    explanation:
      'Soft golden shades keep fair warm skin bright instead of washed out, especially near the face.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'fair-cool',
    depth: 'fair',
    undertone: 'cool',
    bestColors: ['icy pink', 'berry', 'periwinkle', 'lavender', 'cool navy', 'rose red'],
    avoidColors: ['mustard', 'orange rust', 'yellow beige'],
    neutralBasics: ['soft white', 'dove gray', 'cool taupe'],
    explanation:
      'Blue-based shades add clarity to fair cool skin and keep it from turning ruddy or dull.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'fair-neutral',
    depth: 'fair',
    undertone: 'neutral',
    bestColors: ['dusty rose', 'sea glass', 'soft teal', 'blush', 'muted raspberry', 'stone blue'],
    avoidColors: ['neon orange', 'acid yellow', 'harsh optic black'],
    neutralBasics: ['soft white', 'mushroom', 'greige'],
    explanation:
      'Balanced shades with medium softness keep neutral fair skin harmonious without skewing too warm or too icy.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'light-warm',
    depth: 'light',
    undertone: 'warm',
    bestColors: ['coral', 'butter yellow', 'tomato red', 'warm teal', 'cream', 'light olive'],
    avoidColors: ['fuchsia', 'icy blue', 'blue-violet'],
    neutralBasics: ['camel', 'warm ivory', 'sand'],
    explanation:
      'Golden-leaning warm colors echo the skin and help light warm complexions look lively instead of flat.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'light-cool',
    depth: 'light',
    undertone: 'cool',
    bestColors: ['berry', 'cobalt', 'emerald', 'cool pink', 'icy blue', 'plum'],
    avoidColors: ['mustard', 'warm beige', 'orange tomato'],
    neutralBasics: ['cool white', 'charcoal', 'slate'],
    explanation:
      'Clean jewel and blue-based shades brighten light cool skin and reduce sallowness near the face.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'light-neutral',
    depth: 'light',
    undertone: 'neutral',
    bestColors: ['jade', 'balanced teal', 'soft berry', 'blush', 'mid-blue', 'rosewood'],
    avoidColors: ['neon lime', 'sharp orange', 'extreme icy silver'],
    neutralBasics: ['taupe', 'soft navy', 'ecru'],
    explanation:
      'Light neutral skin handles a mix of warm and cool shades best when the intensity stays balanced.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'medium-warm',
    depth: 'medium',
    undertone: 'warm',
    bestColors: ['coral', 'mustard', 'cream', 'warm teal', 'tomato red', 'olive', 'terracotta'],
    avoidColors: ['icy lavender', 'blue-pink magenta', 'silver gray'],
    neutralBasics: ['camel', 'warm ivory', 'cocoa'],
    explanation:
      'Golden and earthy shades echo warmth in medium skin and make the complexion look brighter rather than muted.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'medium-cool',
    depth: 'medium',
    undertone: 'cool',
    bestColors: ['fuchsia', 'sapphire', 'berry', 'emerald', 'raspberry', 'icy lilac'],
    avoidColors: ['orange rust', 'mustard', 'yellow khaki'],
    neutralBasics: ['crisp white', 'navy', 'cool espresso'],
    explanation:
      'Cool jewel tones sharpen medium cool skin and help it appear clearer and more radiant.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'medium-neutral',
    depth: 'medium',
    undertone: 'neutral',
    bestColors: ['balanced red', 'petrol blue', 'jade', 'soft plum', 'coral rose', 'pine'],
    avoidColors: ['neon chartreuse', 'electric orange', 'chalky gray'],
    neutralBasics: ['mushroom', 'soft white', 'deep taupe'],
    explanation:
      'Medium neutral skin can move in either direction, so moderate saturation and balanced temperature are the safest win.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'tan-warm',
    depth: 'tan',
    undertone: 'warm',
    bestColors: ['papaya', 'marigold', 'turmeric', 'warm turquoise', 'rust', 'leaf green'],
    avoidColors: ['icy baby pink', 'frosted lilac', 'cool ash gray'],
    neutralBasics: ['toffee', 'warm sand', 'bronze'],
    explanation:
      'Rich warm shades keep tan warm skin glowing and prevent the complexion from looking dulled by cool frostiness.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'tan-cool',
    depth: 'tan',
    undertone: 'cool',
    bestColors: ['orchid', 'cool ruby', 'teal blue', 'amethyst', 'royal blue', 'magenta berry'],
    avoidColors: ['dusty mustard', 'yellow camel', 'orange peach'],
    neutralBasics: ['ink navy', 'soft black', 'cool mocha'],
    explanation:
      'Blue-based saturated tones help tan cool skin look crisp and dimensional instead of muddy.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'tan-neutral',
    depth: 'tan',
    undertone: 'neutral',
    bestColors: ['watermelon', 'deep teal', 'jade', 'mulberry', 'balanced cobalt', 'warm rose'],
    avoidColors: ['fluoro yellow', 'overly icy pastels', 'flat beige'],
    neutralBasics: ['mink', 'cream taupe', 'espresso'],
    explanation:
      'Tan neutral skin carries both warm and cool influences, so balanced saturated shades tend to flatter most.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'deep-warm',
    depth: 'deep',
    undertone: 'warm',
    bestColors: ['saffron', 'tangerine red', 'marigold', 'forest green', 'warm cobalt', 'aubergine'],
    avoidColors: ['icy lavender', 'powder blue', 'pale gray'],
    neutralBasics: ['copper brown', 'espresso', 'warm cream'],
    explanation:
      'Deep warm skin shines in rich heated colors that mirror warmth and hold their strength next to deeper contrast.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'deep-cool',
    depth: 'deep',
    undertone: 'cool',
    bestColors: ['royal purple', 'fuchsia', 'emerald', 'cobalt', 'cool crimson', 'icy white'],
    avoidColors: ['muddy mustard', 'orange tan', 'yellow olive'],
    neutralBasics: ['pure black', 'ink navy', 'cool charcoal'],
    explanation:
      'Deep cool skin holds strong contrast well, and blue-based brights can make the complexion look especially vivid.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
  {
    id: 'deep-neutral',
    depth: 'deep',
    undertone: 'neutral',
    bestColors: ['cranberry', 'deep teal', 'pine', 'orchid', 'balanced red', 'cobalt'],
    avoidColors: ['dusty beige', 'faded lemon', 'washed lilac'],
    neutralBasics: ['espresso', 'soft black', 'graphite'],
    explanation:
      'Deep neutral skin looks best in confident colors that stay balanced rather than turning too yellow or too icy.',
    sourceLabels: SOURCE_LABELS,
    sourceUrls: SOURCE_URLS,
    version: VERSION,
  },
];

export function getColorRule(depth: SkinDepth, undertone: Undertone): ColorRule | undefined {
  return COLOR_RULES.find((rule) => rule.depth === depth && rule.undertone === undertone);
}
