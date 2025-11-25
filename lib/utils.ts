import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Simple utility to generate lighter/darker shades of a hex color
// Note: In a production environment, we might use a library like chroma-js or colord.
// Here we use a simple RGB interpolation for the demo to avoid external dependencies beyond standard ones.
export function generateShades(hex: string): Record<number, string> {
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);

  const mix = (colorChannel: number, mixColor: number, percentage: number) => {
    return Math.round(colorChannel + (mixColor - colorChannel) * percentage);
  };

  const toHex = (n: number) => {
    const s = n.toString(16);
    return s.length === 1 ? '0' + s : s;
  };

  const getShade = (target: 'black' | 'white', percentage: number) => {
    const mixR = target === 'white' ? 255 : 0;
    const mixG = target === 'white' ? 255 : 0;
    const mixB = target === 'white' ? 255 : 0;

    const newR = mix(r, mixR, percentage);
    const newG = mix(g, mixG, percentage);
    const newB = mix(b, mixB, percentage);

    return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
  };

  // 500 is roughly the base. 50 is lightest, 950 is darkest.
  return {
    50: getShade('white', 0.95),
    100: getShade('white', 0.9),
    200: getShade('white', 0.75),
    300: getShade('white', 0.6),
    400: getShade('white', 0.3),
    500: hex,
    600: getShade('black', 0.1),
    700: getShade('black', 0.3),
    800: getShade('black', 0.5),
    900: getShade('black', 0.7),
    950: getShade('black', 0.85),
  };
}