import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { Clock, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react-native';

import { AnimatedHumanLabsLogo } from '@/components/home/AnimatedHumanLabsLogo';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = SCREEN_WIDTH - 32;
const CARD_GAP = 12;

function AnimatedVialsArt() {
  const floatY = useSharedValue(0);
  const bubbleY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withTiming(-5, { duration: 1900, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    bubbleY.value = withRepeat(
      withTiming(-12, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [bubbleY, floatY]);

  const vialStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const bubbleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bubbleY.value }],
  }));

  return (
    <View className="relative h-24 w-28 items-center justify-center">
      <Animated.View style={vialStyle}>
        <Svg width="104" height="90" viewBox="0 0 104 90" fill="none">
          <Circle cx="52" cy="46" r="36" fill="rgba(255,255,255,0.18)" />
          {/* Left Test Tube */}
          <Rect x="26" y="20" width="18" height="52" rx="9" fill="#FFFFFF" />
          <Rect x="24" y="16" width="22" height="6" rx="3" fill="#A5F3FC" />
          <Path d="M29 44H41V63C41 66.3 38.3 69 35 69C31.7 69 29 66.3 29 63V44Z" fill="#0EA5E9" />
          {/* Right Test Tube */}
          <Rect x="54" y="14" width="20" height="58" rx="10" fill="#FFFFFF" />
          <Rect x="52" y="10" width="24" height="6" rx="3" fill="#FDE68A" />
          <Path
            d="M57 38H71V62C71 65.86 67.86 69 64 69C60.14 69 57 65.86 57 62V38Z"
            fill="#F43F5E"
          />
          {/* Check Badge */}
          <Circle cx="76" cy="64" r="11" fill="#10B981" />
          <Path
            d="M71.5 64L74.5 67L80.5 61"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Animated.View>
      <Animated.View style={[bubbleStyle, { position: 'absolute', top: 20, right: 32 }]}>
        <Svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <Circle cx="6" cy="12" r="2.5" fill="#FDE047" />
          <Circle cx="13" cy="6" r="2" fill="#BAE6FD" />
        </Svg>
      </Animated.View>
    </View>
  );
}

const CARD_COUNT = 3;
const AUTO_ADVANCE_MS = 3500;

/**
 * Swipeable animated hero carousel for the Labs screen with auto-advance every 3.5 seconds.
 */
export function AnimatedLabBanner({ onPressFullBody }: { onPressFullBody: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (isDraggingRef.current) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % CARD_COUNT;
        scrollRef.current?.scrollTo({
          x: next * (CARD_WIDTH + CARD_GAP),
          animated: true,
        });
        return next;
      });
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, []);

  const handleMomentumEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    isDraggingRef.current = false;
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (CARD_WIDTH + CARD_GAP));
    setActiveIndex(Math.max(0, Math.min(CARD_COUNT - 1, index)));
  };

  return (
    <View className="mt-3">
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + CARD_GAP}
        snapToAlignment="start"
        contentContainerStyle={{ paddingHorizontal: 16, gap: CARD_GAP }}
        onScrollBeginDrag={() => {
          isDraggingRef.current = true;
        }}
        onMomentumScrollEnd={handleMomentumEnd}>
        {/* Slide 1: Home Sample Pickup */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={onPressFullBody}
          style={{ width: CARD_WIDTH }}
          className="relative h-[136px] overflow-hidden rounded-3xl">
          <Svg
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <Defs>
              <LinearGradient id="labHero1" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#0F766E" />
                <Stop offset="1" stopColor="#0E4A67" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#labHero1)" />
          </Svg>

          <View className="flex-1 flex-row items-center justify-between px-5 py-3.5">
            <View className="flex-1 pr-2">
              <View className="flex-row items-center self-start rounded-full bg-white/20 px-2.5 py-0.5">
                <ShieldCheck size={11} color="#A7F3D0" strokeWidth={2.4} />
                <Text className="ml-1 text-[10px] font-bold text-[#ECFDF5]">
                  NABL CERTIFIED LABS
                </Text>
              </View>
              <Text className="mt-2 text-[19px] font-extrabold leading-[23px] text-white">
                Home Blood Test{'\n'}in 60 Minutes
              </Text>
              <Text className="mt-1.5 text-[11.5px] font-medium text-[#CCFBF1]">
                No hidden conditions • Safe sterile kits
              </Text>
            </View>
            <AnimatedVialsArt />
          </View>
        </TouchableOpacity>

        {/* Slide 2: Full Body Scan */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={onPressFullBody}
          style={{ width: CARD_WIDTH }}
          className="relative h-[136px] overflow-hidden rounded-3xl">
          <Svg
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <Defs>
              <LinearGradient id="labHero2" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#6D28D9" />
                <Stop offset="1" stopColor="#4338CA" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#labHero2)" />
          </Svg>

          <View className="flex-1 flex-row items-center justify-between px-5 py-3.5">
            <View className="flex-1 pr-2">
              <View className="flex-row items-center self-start rounded-full bg-[#FDE047] px-2.5 py-0.5">
                <Sparkles size={10} color="#18181B" strokeWidth={2.5} />
                <Text className="ml-1 text-[10px] font-extrabold text-[#18181B]">
                  UP TO 60% OFF
                </Text>
              </View>
              <Text className="mt-2 text-[19px] font-extrabold leading-[23px] text-white">
                Full Body{'\n'}Health Screening
              </Text>
              <Text className="mt-1.5 text-[11.5px] font-medium text-[#EDE9FE]">
                78+ vital biomarkers • Digital report
              </Text>
            </View>
            <View className="h-24 w-24 items-center justify-center rounded-3xl bg-white/95">
              <AnimatedHumanLabsLogo size={54} />
            </View>
          </View>
        </TouchableOpacity>

        {/* Slide 3: Fast Digital Reports */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={onPressFullBody}
          style={{ width: CARD_WIDTH }}
          className="relative h-[136px] overflow-hidden rounded-3xl">
          <Svg
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <Defs>
              <LinearGradient id="labHero3" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#0284C7" />
                <Stop offset="1" stopColor="#1D4ED8" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#labHero3)" />
          </Svg>

          <View className="flex-1 flex-row items-center justify-between px-5 py-3.5">
            <View className="flex-1 pr-2">
              <View className="flex-row items-center self-start rounded-full bg-white/20 px-2.5 py-0.5">
                <Clock size={11} color="#E0F2FE" strokeWidth={2.4} />
                <Text className="ml-1 text-[10px] font-bold text-white">FAST REPORTS</Text>
              </View>
              <Text className="mt-2 text-[19px] font-extrabold leading-[23px] text-white">
                Smart Reports{'\n'}in 6–12 Hours
              </Text>
              <Text className="mt-1.5 text-[11.5px] font-medium text-[#DBEAFE]">
                Free sample pickup above ₹499
              </Text>
            </View>
            <AnimatedVialsArt />
          </View>
        </TouchableOpacity>
      </ScrollView>

      <View className="mt-2.5 flex-row items-center justify-center gap-1.5">
        {[0, 1, 2].map((idx) => (
          <View
            key={idx}
            className={`h-1.5 rounded-full ${
              activeIndex === idx ? 'w-5 bg-[#0B7A75]' : 'w-1.5 bg-[#D4D4D8]'
            }`}
          />
        ))}
      </View>
    </View>
  );
}

/**
 * Floating Call To Book button positioned ~1/4 from bottom:
 * shows only the pulsing phone icon initially, expands to "Call to Book" on first tap,
 * and opens the phone dialer on the second tap.
 */
export function CallToBookButton({ onPress }: { onPress: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [measuredWidth, setMeasuredWidth] = useState(59);
  const collapseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const haloScale = useSharedValue(1);
  const haloOpacity = useSharedValue(0.65);
  const iconRotate = useSharedValue(0);
  const dragX = useSharedValue(0);
  const dragY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const dragScale = useSharedValue(1);
  const buttonWidth = useSharedValue(59);
  const snappedLeft = useSharedValue(false);

  const screenHeight = Dimensions.get('window').height;
  const defaultBottom = Math.round(screenHeight * 0.25);

  const minY = -(screenHeight - defaultBottom - 110);
  const maxY = defaultBottom - 24;

  const panGesture = Gesture.Pan()
    .minDistance(6)
    .onStart(() => {
      startX.value = dragX.value;
      startY.value = dragY.value;
      dragScale.value = withSpring(1.07, { damping: 12, stiffness: 260 });
    })
    .onUpdate((e) => {
      const leftEdgeX = -(SCREEN_WIDTH - 32 - buttonWidth.value);
      const nextX = startX.value + e.translationX;
      const nextY = startY.value + e.translationY;
      dragX.value = Math.min(14, Math.max(leftEdgeX - 14, nextX));
      dragY.value = Math.min(maxY + 14, Math.max(minY - 14, nextY));
    })
    .onEnd((e) => {
      const leftEdgeX = -(SCREEN_WIDTH - 32 - buttonWidth.value);
      const midX = leftEdgeX / 2;
      const projectedX = dragX.value + e.velocityX * 0.12;
      const snapToLeft = projectedX < midX;

      snappedLeft.value = snapToLeft;
      const targetX = snapToLeft ? leftEdgeX : 0;
      const targetY = Math.min(maxY, Math.max(minY, dragY.value));

      dragScale.value = withSpring(1, { damping: 11, stiffness: 220 });
      dragX.value = withSpring(targetX, {
        damping: 11,
        stiffness: 170,
        mass: 0.85,
      });
      dragY.value = withSpring(targetY, {
        damping: 13,
        stiffness: 190,
      });
    });

  useEffect(() => {
    buttonWidth.value = measuredWidth;
    if (snappedLeft.value) {
      dragX.value = withSpring(-(SCREEN_WIDTH - 32 - measuredWidth), {
        damping: 14,
        stiffness: 200,
      });
    }
  }, [buttonWidth, dragX, measuredWidth, snappedLeft]);

  useEffect(() => {
    haloScale.value = withRepeat(
      withTiming(1.65, { duration: 1200, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    haloOpacity.value = withRepeat(
      withTiming(0, { duration: 1200, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    iconRotate.value = withRepeat(
      withSequence(
        withTiming(-14, { duration: 80 }),
        withTiming(14, { duration: 80 }),
        withTiming(-10, { duration: 80 }),
        withTiming(10, { duration: 80 }),
        withTiming(0, { duration: 80 }),
        withDelay(1400, withTiming(0, { duration: 0 }))
      ),
      -1,
      false
    );

    return () => {
      if (collapseTimerRef.current) {
        clearTimeout(collapseTimerRef.current);
      }
    };
  }, [haloOpacity, haloScale, iconRotate]);

  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: haloScale.value }],
    opacity: haloOpacity.value,
  }));

  const wiggleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${iconRotate.value}deg` }],
  }));

  const dragStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: dragX.value },
      { translateY: dragY.value },
      { scale: dragScale.value },
    ],
  }));

  const handlePress = async () => {
    if (!expanded) {
      setExpanded(true);
      if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = setTimeout(() => {
        setExpanded(false);
      }, 4500);
      return;
    }

    if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current);
    setExpanded(false);

    try {
      const telUrl = 'tel:+9118001029999';
      const supported = await Linking.canOpenURL(telUrl);
      if (supported) {
        await Linking.openURL(telUrl);
      } else {
        onPress();
      }
    } catch {
      onPress();
    }
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        onLayout={(event) => {
          const w = Math.round(event.nativeEvent.layout.width);
          if (w !== measuredWidth) {
            setMeasuredWidth(w);
          }
        }}
        style={[dragStyle, { position: 'absolute', right: 16, bottom: defaultBottom }]}>
        <TouchableOpacity
          onPress={handlePress}
          activeOpacity={0.88}
          accessibilityRole="button"
          accessibilityLabel={expanded ? 'Call to Book' : 'Open Call to Book'}
          style={{
            shadowColor: '#0284C7',
            shadowOffset: { width: 0, height: 6 },
            shadowOpacity: 0.22,
            shadowRadius: 12,
            elevation: 8,
          }}
          className={`flex-row items-center overflow-visible rounded-full border-[1.5px] border-[#0284C7] bg-[#F5F4F0] ${
            expanded ? 'py-1.5 pl-1.5 pr-4' : 'p-1.5'
          }`}>
          <View className="relative h-11 w-11 items-center justify-center overflow-visible">
            <Animated.View
              style={haloStyle}
              className="absolute inset-0 rounded-full bg-[#38BDF8]"
            />
            <View className="h-11 w-11 items-center justify-center rounded-full bg-[#0284C7]">
              <Animated.View style={wiggleStyle}>
                <PhoneCall size={21} color="#FFFFFF" strokeWidth={2.3} />
              </Animated.View>
            </View>
          </View>
          {expanded ? (
            <Text className="ml-2.5 text-[14px] font-extrabold tracking-tight text-[#0F172A]">
              Call to Book
            </Text>
          ) : null}
        </TouchableOpacity>
      </Animated.View>
    </GestureDetector>
  );
}
