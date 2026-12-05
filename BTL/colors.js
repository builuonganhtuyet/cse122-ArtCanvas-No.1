function normalizeHex(value) {
  const clean = value.trim().replace(/^#/, "");
  return /^[0-9a-fA-F]{6}$/.test(clean) ? `#${clean.toUpperCase()}` : null;
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const toHex = (value) => Math.round(Math.max(0, Math.min(255, value))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return { h, s: s * 100, l: l * 100 };
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

function contrastText(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance > 0.61 ? "#1B1E2C" : "#FFFFFF";
}

function generatePalette(hex, harmony) {
  const { r, g, b } = hexToRgb(hex);
  const { h, s, l } = rgbToHsl(r, g, b);
  const hue = (offset) => hslToRgb(h + offset, s, l);
  let colors;
  if (harmony === "analogous") {
    colors = [hue(-35), hue(0), hue(35), hue(65), hslToRgb(h, 18, 94)];
  } else if (harmony === "triadic") {
    colors = [hue(0), hue(120), hue(240), hue(30), hslToRgb(h, 18, 94)];
  } else if (harmony === "monochrome") {
    colors = [
      hslToRgb(h, Math.max(12, s - 20), 91),
      hslToRgb(h, s, Math.min(80, l + 24)),
      hex,
      hslToRgb(h, s, Math.max(28, l - 18)),
      hslToRgb(h, s, Math.max(12, l - 34))
    ];
  } else {
    colors = [
      hex,
      hslToRgb(h + 180, Math.max(48, s), Math.min(76, l + 5)),
      hslToRgb(h + 30, Math.min(92, s + 8), Math.min(86, l + 22)),
      hslToRgb(h + 205, Math.max(35, s - 10), Math.min(82, l + 14)),
      hslToRgb(h, 18, 94)
    ];
  }
  return colors;
}

