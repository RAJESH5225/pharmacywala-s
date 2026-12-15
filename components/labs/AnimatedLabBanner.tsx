import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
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
 * Floating Call To Book concierge button positioned ~1/4 from the bottom with a large pulsing icon.
 */
export function CallToBookButton({ onPress }: { onPress: () => void }) {
  const haloScale = useSharedValue(1);
  const haloOpacity = useSharedValue(0.45);
  const defaultBottom = Math.round(Dimensions.get('window').height * 0.25);

  useEffect(() => {
    haloScale.value = withRepeat(
      withTiming(1.32, { duration: 1300, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    haloOpacity.value = withRepeat(
      withTiming(0, { duration: 1300, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, [haloOpacity, haloScale]);

  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: haloScale.value }],
    opacity: haloOpacity.value,
  }));

  return (
    <View style={{ position: 'absolute', right: 16, bottom: defaultBottom }}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.88}
        accessibilityRole="button"
        accessibilityLabel="Call to book lab test"
        className="flex-row items-center rounded-full border border-[#BFB2FC] bg-[#DAD1FF] py-2 pl-2 pr-4 shadow-xl">
        <View className="relative mr-2.5 h-12 w-12 items-center justify-center">
          <Animated.View style={haloStyle} className="absolute inset-0 rounded-full bg-white" />
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#181920]">
            <PhoneCall size={25} color="#FFFFFF" strokeWidth={2.3} />
          </View>
        </View>
        <View>
          <Text className="text-[10px] font-bold uppercase tracking-wider text-[#181920]/75">
            24×7 Expert
          </Text>
          <Text className="text-[13px] font-extrabold leading-[16px] text-[#181920]">
            Call to Book
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
