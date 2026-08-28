export function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

/** Parse a '#RGB' or '#RRGGBB' hex string into { r, g, b } in 0–255. */
export function hexToRgb(hex) {
  let h = String(hex).replace('#', '').trim();
  if (h.length === 3) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('');
  }
  const int = parseInt(h, 16);
  if (Number.isNaN(int) || h.length !== 6) {
    return { r: 0, g: 0, b: 0 };
  }
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

export function rgbToHex(r, g, b) {
  const to = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase();
}

export function rgbToString({ r, g, b }) {
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

export function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;

  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;

  let rgb;
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];

  return {
    r: (rgb[0] + m) * 255,
    g: (rgb[1] + m) * 255,
    b: (rgb[2] + m) * 255,
  };
}

export function hslToHex(h, s, l) {
  const { r, g, b } = hslToRgb(h, s, l);
  return rgbToHex(r, g, b);
}

export function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHsl(r, g, b);
}

/** Generate a random, visually pleasing base color in hex. */
export function randomBaseColor() {
  const h = Math.random() * 360;
  const s = 42 + Math.random() * 43; // 42–85
  const l = 38 + Math.random() * 34; // 38–72
  return hslToHex(h, s, l);
}

export const HARMONIES = [
  { id: 'analogous', label: 'Analogous' },
  { id: 'monochromatic', label: 'Monochromatic' },
  { id: 'complementary', label: 'Complementary' },
  { id: 'split-complementary', label: 'Split Complementary' },
  { id: 'triadic', label: 'Triadic' },
  { id: 'tetradic', label: 'Tetradic' },
];

/**
 * Derive a 5-color scheme from a base color using a harmony rule.
 * Always returns an array of 5 hex strings.
 */
export function generateScheme(baseHex, harmony) {
  const { h, s, l } = hexToHsl(baseHex);
  const wrap = (deg) => ((deg % 360) + 360) % 360;
  const light = (amount) => clamp(l + amount, 0, 100);
  const sat = (amount) => clamp(s + amount, 0, 100);

  switch (harmony) {
    case 'analogous':
      return [wrap(h - 40), wrap(h - 20), h, wrap(h + 20), wrap(h + 40)].map(
        (hh) => hslToHex(hh, s, l)
      );
    case 'monochromatic':
      return [
        hslToHex(h, s, light(-24)),
        hslToHex(h, s, light(-12)),
        hslToHex(h, s, l),
        hslToHex(h, sat(-10), light(12)),
        hslToHex(h, sat(-20), light(24)),
      ];
    case 'complementary': {
      const c = wrap(h + 180);
      return [
        hslToHex(h, s, light(-10)),
        hslToHex(h, s, l),
        hslToHex(c, s, light(-5)),
        hslToHex(c, s, l),
        hslToHex(h, sat(-15), light(18)),
      ];
    }
    case 'split-complementary':
      return [
        hslToHex(h, s, l),
        hslToHex(wrap(h + 150), s, l),
        hslToHex(wrap(h + 210), s, l),
        hslToHex(h, sat(-15), light(18)),
        hslToHex(wrap(h + 180), sat(-10), l),
      ];
    case 'triadic':
      return [
        hslToHex(h, s, l),
        hslToHex(wrap(h + 120), s, l),
        hslToHex(wrap(h + 240), s, l),
        hslToHex(h, sat(-18), light(20)),
        hslToHex(wrap(h + 120), sat(-18), light(20)),
      ];
    case 'tetradic':
      return [
        hslToHex(h, s, l),
        hslToHex(wrap(h + 90), s, l),
        hslToHex(wrap(h + 180), s, l),
        hslToHex(wrap(h + 270), s, l),
        hslToHex(h, sat(-15), light(15)),
      ];
    default:
      return [baseHex, baseHex, baseHex, baseHex, baseHex];
  }
}

function channelToLinear(c) {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** WCAG relative luminance for a hex color. */
export function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
}

/** WCAG contrast ratio between two hex colors (1–21). */
export function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** WCAG pass/fail buckets for a given contrast ratio. */
export function contrastRatings(ratio) {
  return {
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
    aaaLarge: ratio >= 4.5,
  };
}

/** Return '#FFFFFF' or '#000000' — whichever contrasts better with the color. */
export function bestTextColor(hex) {
  return contrastRatio(hex, '#FFFFFF') >= contrastRatio(hex, '#000000')
    ? '#FFFFFF'
    : '#000000';
}

/** Format a hex color for display/copy in the chosen notation. */
export function formatColor(hex, format) {
  return format === 'rgb' ? rgbToString(hexToRgb(hex)) : hex;
}
