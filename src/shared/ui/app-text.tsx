import type { ComponentPropsWithRef } from 'react';
import { Text } from 'react-native';

import { Colors, Typography, type ColorName, type TextVariant } from '@/constants/theme';

export type AppTextProps = ComponentPropsWithRef<typeof Text> & {
  variant?: TextVariant;
  color?: ColorName;
};

export function AppText({ variant = 'body', color, style, ...props }: AppTextProps) {
  return (
    <Text
      {...props}
      style={[Typography[variant], color && { color: Colors[color] }, style]}
    />
  );
}
