import { describe, expect, it } from 'vitest';

import { COLOR_RULES, getColorRule } from '../lib/color-rules';

describe('color rules', () => {
  it('covers every depth and undertone combination in the bundled dataset', () => {
    expect(COLOR_RULES).toHaveLength(15);
  });

  it('returns the expected rule for a valid depth and undertone pair', () => {
    expect(getColorRule('medium', 'warm')).toMatchObject({
      id: 'medium-warm',
      version: '2026-03-v1',
    });
  });

  it('provides at least five best colors and at least two avoid colors for each rule', () => {
    expect(
      COLOR_RULES.every((rule) => rule.bestColors.length >= 5 && rule.avoidColors.length >= 2)
    ).toBe(true);
  });
});
