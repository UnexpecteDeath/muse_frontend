import { useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors, Radii, type ColorName } from '@/constants/theme';

import { AppText } from './app-text';
import { Spinner } from './spinner';

const backgrounds = {
  default: Colors.plum,
  pressed: Colors.text,
  selected: Colors.accent,
  focused: Colors.plum,
  disabled: `${Colors.plum}6E`, // 43% opacity, keeping the label white.
  loading: Colors.plum,
  error: Colors.error,
  black: Colors.black,
  white: Colors.surface,
} as const;

export type ButtonVariant = keyof typeof backgrounds;

export type ButtonProps = Omit<ComponentPropsWithRef<typeof Pressable>, 'children'> & {
  children: string;
  variant?: ButtonVariant;
  labelColor?: ColorName;
  startIcon?: ReactNode;
};

export function Button({
  children,
  variant = 'default',
  labelColor,
  startIcon,
  disabled,
  onFocus,
  onBlur,
  accessibilityState,
  style,
  ...props
}: ButtonProps) {
  const [focused, setFocused] = useState(false);
  const loading = variant === 'loading';
  const appearance = disabled && !loading ? 'disabled' : variant;
  const selected = appearance === 'selected';
  const blocked = appearance === 'disabled' || loading;
  const darkLabel = selected || appearance === 'white';

  return (
    <Pressable
      accessibilityRole="button"
      {...props}
      accessibilityState={{
        ...accessibilityState,
        disabled: blocked,
        busy: loading,
        selected: variant === 'selected',
      }}
      disabled={blocked}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      style={(state) => [
        styles.button,
        { backgroundColor: backgrounds[appearance] },
        state.pressed && !blocked && (darkLabel ? styles.lightPressed : styles.pressed),
        typeof style === 'function' ? style(state) : style,
      ]}>
      {!blocked && (focused || variant === 'focused') && (
        <View pointerEvents="none" style={styles.focusRing} />
      )}
      {selected && (
        <View style={styles.icon}>
          <View style={styles.check} />
        </View>
      )}
      {loading && <Spinner />}
      {!loading && !selected && startIcon}
      <AppText
        variant="button"
        color={labelColor ?? (darkLabel ? 'plum' : 'surface')}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        style={styles.label}>
        {children}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    maxWidth: 216,
    height: 48,
    borderRadius: Radii.pill,
    paddingVertical: 14.5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: { flexShrink: 1, textAlign: 'center', includeFontPadding: false },
  pressed: { backgroundColor: backgrounds.pressed },
  lightPressed: { opacity: 0.8 },
  focusRing: {
    ...StyleSheet.absoluteFill,
    borderRadius: Radii.pill,
    borderWidth: 2,
    borderColor: Colors.iris,
  },
  icon: { width: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  check: {
    width: 12,
    height: 6,
    borderLeftWidth: 1.75,
    borderBottomWidth: 1.75,
    borderColor: Colors.plum,
    transform: [{ translateY: -1 }, { rotate: '-45deg' }],
  },
});
