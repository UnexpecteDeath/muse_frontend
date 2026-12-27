import LoaderCircle from 'lucide-react-native/icons/loader-circle';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { Colors } from '@/constants/theme';

export function Spinner({ color = Colors.surface }: { color?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <Animated.View
      aria-hidden
      style={
        !reduceMotion && {
          animationName: {
            from: { transform: [{ rotate: '0deg' }] },
            to: { transform: [{ rotate: '360deg' }] },
          },
          animationDuration: '900ms',
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }
      }>
      <LoaderCircle color={color} size={18} strokeWidth={2.75} />
    </Animated.View>
  );
}
