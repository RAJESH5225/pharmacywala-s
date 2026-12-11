import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import {
  Activity,
  Bandage,
  Droplets,
  HeartPulse,
  Microscope,
  Pill,
  ShieldPlus,
  Stethoscope,
  Syringe,
  Tablets,
  Thermometer,
} from 'lucide-react-native';

interface TileConfig {
  id: string;
  bg: string;
  icon: React.ReactNode;
}

const TILE_HEIGHT = 120;
const TILE_GAP = 12;
const ITEM_STRIDE = TILE_HEIGHT + TILE_GAP;

const LEFT_COL: TileConfig[] = [
  { id: 'l1', bg: '#F7F5EE', icon: <Thermometer size={40} color="#D97706" strokeWidth={1.8} /> },
  { id: 'l2', bg: '#FCEBDC', icon: <Droplets size={40} color="#EA580C" strokeWidth={1.8} /> },
  { id: 'l3', bg: '#FBECEE', icon: <Bandage size={40} color="#E11D48" strokeWidth={1.8} /> },
  { id: 'l4', bg: '#E6F7F1', icon: <Tablets size={40} color="#0D9488" strokeWidth={1.8} /> },
  { id: 'l5', bg: '#FDF4DC', icon: <Pill size={40} color="#CA8A04" strokeWidth={1.8} /> },
];

const CENTER_COL: TileConfig[] = [
  { id: 'c1', bg: '#E3F5FE', icon: <Stethoscope size={42} color="#0284C7" strokeWidth={1.8} /> },
  { id: 'c2', bg: '#D6F3D6', icon: <Pill size={44} color="#16A34A" strokeWidth={1.8} /> },
  { id: 'c3', bg: '#DCF0FD', icon: <ShieldPlus size={42} color="#0EA5E9" strokeWidth={1.8} /> },
  { id: 'c4', bg: '#FDF4DC', icon: <HeartPulse size={42} color="#D97706" strokeWidth={1.8} /> },
  { id: 'c5', bg: '#EDE9FE', icon: <Microscope size={42} color="#7C3AED" strokeWidth={1.8} /> },
];

const RIGHT_COL: TileConfig[] = [
  { id: 'r1', bg: '#FCE6EB', icon: <Activity size={40} color="#DB2777" strokeWidth={1.8} /> },
  { id: 'r2', bg: '#E6E4FA', icon: <Syringe size={40} color="#6D28D9" strokeWidth={1.8} /> },
  { id: 'r3', bg: '#FDECD6', icon: <Pill size={40} color="#EA580C" strokeWidth={1.8} /> },
  { id: 'r4', bg: '#E0F2FE', icon: <ShieldPlus size={40} color="#0284C7" strokeWidth={1.8} /> },
  { id: 'r5', bg: '#DCFCE7', icon: <Bandage size={40} color="#15803D" strokeWidth={1.8} /> },
];

function CollageTile({ bg, icon }: { bg: string; icon: React.ReactNode }) {
  return (
    <View
      style={{ backgroundColor: bg, height: TILE_HEIGHT, marginBottom: TILE_GAP }}
      className="w-full items-center justify-center rounded-[24px] shadow-sm">
      <View className="h-16 w-16 items-center justify-center rounded-2xl bg-white/75">{icon}</View>
    </View>
  );
}

interface MarqueeColumnProps {
  items: TileConfig[];
  direction: 'up' | 'down';
  durationMs: number;
  className?: string;
}

function MarqueeColumn({ items, direction, durationMs, className }: MarqueeColumnProps) {
  const cycleHeight = items.length * ITEM_STRIDE;
  const translateY = useSharedValue(direction === 'down' ? -cycleHeight : 0);

  useEffect(() => {
    const startVal = direction === 'down' ? -cycleHeight : 0;
    const endVal = direction === 'down' ? 0 : -cycleHeight;
    translateY.value = startVal;
    translateY.value = withRepeat(
      withTiming(endVal, {
        duration: durationMs,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, [cycleHeight, direction, durationMs, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const loopItems = [...items, ...items];

  return (
    <View className={className}>
      <Animated.View style={animatedStyle}>
        {loopItems.map((item, idx) => (
          <CollageTile key={`${item.id}-${idx}`} bg={item.bg} icon={item.icon} />
        ))}
      </Animated.View>
    </View>
  );
}

/**
 * Animated three-column medical item collage: outer columns drift downward, center drifts upward.
 */
export function WelcomeCollage() {
  return (
    <View className="relative w-full flex-1 overflow-hidden bg-white">
      <View className="flex-row justify-between gap-3 px-1">
        <MarqueeColumn
          items={LEFT_COL}
          direction="down"
          durationMs={16000}
          className="-ml-8 flex-1"
        />
        <MarqueeColumn
          items={CENTER_COL}
          direction="up"
          durationMs={14000}
          className="flex-[1.15]"
        />
        <MarqueeColumn
          items={RIGHT_COL}
          direction="down"
          durationMs={17500}
          className="-mr-8 flex-1"
        />
      </View>

      <View className="pointer-events-none absolute bottom-0 left-0 right-0 h-28">
        <Svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
          <Defs>
            <LinearGradient id="welcomeFade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
              <Stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0.85" />
              <Stop offset="1" stopColor="#FFFFFF" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100" height="100" fill="url(#welcomeFade)" />
        </Svg>
      </View>
    </View>
  );
}
