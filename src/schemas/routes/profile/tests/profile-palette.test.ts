import { describe, expect, it } from '@jest/globals';
import {
  createProfilePalette,
  DEFAULT_PROFILE_ACCENT_HEX,
} from '../../../../constants/profile-palette.js';

const luminance = (hex: string): number => {
  const channels = [1, 3, 5].map(
    (start: number) => Number.parseInt(hex.slice(start, start + 2), 16) / 255
  );
  const [red, green, blue] = channels.map((value: number) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * red! + 0.7152 * green! + 0.0722 * blue!;
};
const contrastWithWhite = (hex: string): number =>
  1.05 / (luminance(hex) + 0.05);

describe('createProfilePalette', () => {
  it('uses the default accent when none is given', () => {
    expect(createProfilePalette().accent).toBe(
      DEFAULT_PROFILE_ACCENT_HEX.toLowerCase()
    );
  });

  it('writes the accent in lower case', () => {
    expect(createProfilePalette('#AABBCC').accent).toBe('#aabbcc');
  });

  it('keeps a dark accent as it is for text and borders', () => {
    const palette = createProfilePalette('#1a3d7c');

    expect(palette.accentText).toBe('#1a3d7c');
    expect(palette.accentBorder).toBe('#1a3d7c');
    expect(palette.onAccent).toBe('#ffffff');
  });

  it('darkens a light accent until text reaches a 4.5 contrast on white', () => {
    const palette = createProfilePalette('#ffee88');

    expect(palette.accentText).not.toBe('#ffee88');
    expect(contrastWithWhite(palette.accentText)).toBeGreaterThanOrEqual(4.5);
    expect(contrastWithWhite(palette.accentBorder)).toBeGreaterThanOrEqual(3);
    expect(palette.onAccent).toBe('#000000');
  });

  it('darkens borders less than text', () => {
    const palette = createProfilePalette('#ffee88');

    expect(luminance(palette.accentBorder)).toBeGreaterThan(
      luminance(palette.accentText)
    );
  });

  it('handles white and black', () => {
    expect(
      contrastWithWhite(createProfilePalette('#ffffff').accentText)
    ).toBeGreaterThanOrEqual(4.5);
    expect(createProfilePalette('#000000').onAccent).toBe('#ffffff');
  });

  it('rejects a colour that is not a six-digit hex value', () => {
    expect(() => createProfilePalette('#fff')).toThrow();
    expect(() => createProfilePalette('red')).toThrow();
  });
});
