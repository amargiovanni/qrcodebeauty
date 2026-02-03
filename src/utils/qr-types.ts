export type DotStyle = 'square' | 'rounded' | 'dots' | 'classy' | 'classy-rounded' | 'extra-rounded';
export type CornerSquareStyle = 'square' | 'dot' | 'extra-rounded';
export type CornerDotStyle = 'square' | 'dot';

export interface QRCodeColors {
  dark: string;
  light: string;
  useGradient: boolean;
  gradientColor1: string;
  gradientColor2: string;
  gradientType: 'linear' | 'radial';
}

export interface QRCodeOptions {
  text: string;
  size: number;
  margin: number;
  dotStyle: DotStyle;
  cornerSquareStyle: CornerSquareStyle;
  cornerDotStyle: CornerDotStyle;
  colors: QRCodeColors;
  logoUrl: string | null;
  logoSize: number;
  errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H';
}

export interface DownloadFormat {
  value: 'png' | 'svg' | 'jpeg' | 'webp';
  label: string;
}

export const DOT_STYLES: { value: DotStyle; label: string }[] = [
  { value: 'square', label: 'Quadrato' },
  { value: 'rounded', label: 'Arrotondato' },
  { value: 'dots', label: 'Punti' },
  { value: 'classy', label: 'Classico' },
  { value: 'classy-rounded', label: 'Classico Arrotondato' },
  { value: 'extra-rounded', label: 'Extra Arrotondato' },
];

export const CORNER_SQUARE_STYLES: { value: CornerSquareStyle; label: string }[] = [
  { value: 'square', label: 'Quadrato' },
  { value: 'dot', label: 'Punto' },
  { value: 'extra-rounded', label: 'Extra Arrotondato' },
];

export const CORNER_DOT_STYLES: { value: CornerDotStyle; label: string }[] = [
  { value: 'square', label: 'Quadrato' },
  { value: 'dot', label: 'Punto' },
];

export const DOWNLOAD_FORMATS: DownloadFormat[] = [
  { value: 'png', label: 'PNG' },
  { value: 'svg', label: 'SVG' },
  { value: 'jpeg', label: 'JPEG' },
  { value: 'webp', label: 'WebP' },
];

export const ERROR_CORRECTION_LEVELS: { value: 'L' | 'M' | 'Q' | 'H'; label: string }[] = [
  { value: 'L', label: 'Basso (7%)' },
  { value: 'M', label: 'Medio (15%)' },
  { value: 'Q', label: 'Alto (25%)' },
  { value: 'H', label: 'Massimo (30%)' },
];

export const DEFAULT_OPTIONS: QRCodeOptions = {
  text: 'https://',
  size: 300,
  margin: 2,
  dotStyle: 'rounded',
  cornerSquareStyle: 'extra-rounded',
  cornerDotStyle: 'dot',
  colors: {
    dark: '#a855f7',
    light: '#0a0a0f',
    useGradient: true,
    gradientColor1: '#a855f7',
    gradientColor2: '#ec4899',
    gradientType: 'linear',
  },
  logoUrl: null,
  logoSize: 0.3,
  errorCorrectionLevel: 'H',
};
