import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

interface AnimatedHumanLabsLogoProps {
  size?: number;
}

/**
 * Animated human diagnostic scanner logo for the Labs quick-action tile.
 */
export function AnimatedHumanLabsLogo({ size = 28 }: AnimatedHumanLabsLogoProps) {
  const scanProgress = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    scanProgress.value = withRepeat(
      withTiming(1, {
        duration: 1800,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
    pulse.value = withRepeat(
      withTiming(1.06, {
        duration: 1400,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, [pulse, scanProgress]);

  const scanBeamStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: 4 + scanProgress.value * (size - 10) }],
  }));

  const bodyPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  return (
    <View style={{ width: size, height: size }} className="relative items-center justify-center">
      <Animated.View style={bodyPulseStyle}>
        <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          {/* Scanner Corner Brackets */}
          <Path
            d="M4 9V5.5C4 4.67 4.67 4 5.5 4H9M23 4H26.5C27.33 4 28 4.67 28 5.5V9M28 23V26.5C28 27.33 27.33 28 26.5 28H23M9 28H5.5C4.67 28 4 27.33 4 26.5V23"
            stroke="#9333EA"
            strokeWidth="2.1"
            strokeLinecap="round"
          />

          {/* Human Head */}
          <Circle cx="16" cy="9.2" r="2.7" fill="#9333EA" />

          {/* Human Torso & Arms */}
          <Path
            d="M11 14.5C11 13.4 11.9 12.6 13 12.6H19C20.1 12.6 21 13.4 21 14.5V19.2C21 19.75 20.55 20.2 20 20.2H18.8V25.2C18.8 25.86 18.26 26.4 17.6 26.4C16.94 26.4 16.4 25.86 16.4 25.2V20.5H15.6V25.2C15.6 25.86 15.06 26.4 14.4 26.4C13.74 26.4 13.2 25.86 13.2 25.2V20.2H12C11.45 20.2 11 19.75 11 19.2V14.5Z"
            fill="#A855F7"
          />

          {/* Subtle Chest Pulse Dot */}
          <Circle cx="16" cy="15.8" r="1.1" fill="#FDE047" />
        </Svg>
      </Animated.View>

      {/* Moving Laser Scan Line */}
      <Animated.View
        pointerEvents="none"
        style={[
          scanBeamStyle,
          {
            position: 'absolute',
            top: 0,
            left: 2,
            right: 2,
            height: 2.2,
          },
        ]}>
        <Svg width="100%" height="3" viewBox="0 0 28 3" preserveAspectRatio="none">
          <Rect x="0" y="0.5" width="28" height="2" rx="1" fill="#7E22CE" />
        </Svg>
      </Animated.View>
    </View>
  );
}
