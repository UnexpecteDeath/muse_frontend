import { Image } from 'expo-image';
import * as SplashScreen from 'expo-splash-screen';
import { useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { Easing, FadeOut, ReduceMotion } from 'react-native-reanimated';

import { Colors, Gradients } from '@/constants/theme';

// Match the native image widths in app.json, including Android's circular mask.
const logoSize = process.env.EXPO_OS === 'android' ? 180 : 220;
const fadeOut = FadeOut.delay(600)
  .duration(250)
  .easing(Easing.bezier(0.23, 1, 0.32, 1))
  .reduceMotion(ReduceMotion.System);

export function LaunchSplash() {
  const [visible, setVisible] = useState(true);

  function dismiss() {
    SplashScreen.hide();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <Animated.View
      exiting={fadeOut}
      style={{
        ...StyleSheet.absoluteFill,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.lavender,
        backgroundImage: Gradients.lavender,
      }}>
      <Image
        source={require('@/assets/images/splash-icon.png')}
        style={{ width: logoSize, height: logoSize }}
        contentFit="contain"
        accessibilityLabel="Muse"
        onDisplay={dismiss}
        onError={dismiss}
      />
    </Animated.View>
  );
}
