import { Platform, type TextStyle } from 'react-native';

export const Colors = {
  lavender: '#A3A4CF',
  iris: '#9092BE',
  lavenderLight: '#C6C7E4',
  lavenderSoft: '#EFEEF8',
  accent: '#D5FA68',
  plum: '#392849',
  black: '#000000',
  text: '#262332',
  caption: '#716E82',
  surface: '#FFFFFF',
  background: '#F7F7FA',
  divider: '#EDECF2',
  textSecondary: '#58546B',
  error: '#A33549',
  outline: '#878399',
  underlay: '#E3E3F4',
} as const;

export const Gradients = {
  lavender: `linear-gradient(200deg, ${Colors.lavender} 7%, ${Colors.lavenderLight} 96%)`,
} as const;

export const Radii = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  xxl: 32,
  pill: 99,
} as const;

// iOS automatically adjusts SF Pro's optical size between Text and Display.
const fonts = Platform.select({
  ios: { display: 'system-ui', text: 'system-ui' },
  web: {
    display: '"SF Pro Display", system-ui, sans-serif',
    text: '"SF Pro Text", system-ui, sans-serif',
  },
  default: { display: 'sans-serif', text: 'sans-serif' },
});

export const Typography = {
  largeTitle: { fontFamily: fonts.display, fontSize: 32, fontWeight: '700', color: Colors.text },
  screenTitle: { fontFamily: fonts.display, fontSize: 28, fontWeight: '600', color: Colors.text },
  sectionTitle: { fontFamily: fonts.display, fontSize: 21, fontWeight: '600', color: Colors.text },
  cardTitle: { fontFamily: fonts.display, fontSize: 16, fontWeight: '600', color: Colors.text },
  button: {
    fontFamily: fonts.text,
    fontSize: 16,
    lineHeight: 19,
    fontWeight: '600',
    color: Colors.surface,
  },
  body: { fontFamily: fonts.text, fontSize: 17, fontWeight: '400', color: Colors.text },
  input: { fontFamily: fonts.text, fontSize: 15, fontWeight: '400', color: Colors.text },
  secondary: { fontFamily: fonts.text, fontSize: 14, fontWeight: '400', color: Colors.textSecondary },
  caption: { fontFamily: fonts.text, fontSize: 13, fontWeight: '500', color: Colors.caption },
} as const satisfies Record<string, TextStyle>;

export type ColorName = keyof typeof Colors;
export type TextVariant = keyof typeof Typography;
