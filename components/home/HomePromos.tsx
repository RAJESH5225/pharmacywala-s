import React, { memo, useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import {
  ArrowRight,
  BadgeCheck,
  Lock,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react-native';

import { CareCategoryId } from '@/constants/catalog';

const SCREEN_WIDTH = Dimensions.get('window').width;
const BANNER_WIDTH = SCREEN_WIDTH - 32;
const BANNER_GAP = 12;

interface PromoBannerCarouselProps {
  onSelectCategory: (categoryId: CareCategoryId) => void;
}

function HealthcareIllustration() {
  return (
    <Svg width="108" height="96" viewBox="0 0 108 96" fill="none">
      <Circle cx="58" cy="48" r="40" fill="rgba(255,255,255,0.18)" />
      {/* Medicine Bottle */}
      <Rect x="22" y="30" width="36" height="50" rx="8" fill="#FFFFFF" />
      <Rect x="27" y="21" width="26" height="10" rx="3" fill="#BAE6FD" />
      <Rect x="28" y="42" width="24" height="22" rx="4" fill="#E0F2FE" />
      <Rect x="38" y="46" width="4" height="14" rx="1.5" fill="#0284C7" />
      <Rect x="33" y="51" width="14" height="4" rx="1.5" fill="#0284C7" />
      {/* Capsule Pill */}
      <Path
        d="M66 56L82 40C86 36 92 36 96 40C100 44 100 50 96 54L80 70C76 74 70 74 66 70C62 66 62 60 66 56Z"
        fill="#FDE047"
      />
      <Path d="M74 48L82 40C86 36 92 36 96 40C100 44 100 50 96 54L88 62L74 48Z" fill="#FFFFFF" />
    </Svg>
  );
}

function SkinCareIllustration() {
  return (
    <Svg width="108" height="96" viewBox="0 0 108 96" fill="none">
      <Circle cx="58" cy="48" r="40" fill="rgba(255,255,255,0.22)" />
      {/* Serum Dropper Bottle */}
      <Rect x="24" y="34" width="34" height="46" rx="9" fill="#FFFFFF" />
      <Rect x="34" y="20" width="14" height="14" rx="4" fill="#FBCFE8" />
      <Rect x="38" y="13" width="6" height="9" rx="3" fill="#BE185D" />
      <Rect x="30" y="46" width="22" height="20" rx="4" fill="#FDF2F8" />
      <Circle cx="41" cy="56" r="5" fill="#EC4899" />
      {/* Cream Jar */}
      <Rect x="62" y="52" width="34" height="28" rx="8" fill="#FCE7F3" />
      <Rect x="60" y="46" width="38" height="9" rx="4" fill="#FFFFFF" />
      <Circle cx="84" cy="28" r="5" fill="#FDE68A" />
    </Svg>
  );
}

function FreeDeliveryIllustration() {
  return (
    <Svg width="108" height="96" viewBox="0 0 108 96" fill="none">
      <Circle cx="56" cy="48" r="40" fill="rgba(255,255,255,0.2)" />
      {/* Parcel Box */}
      <Rect x="20" y="32" width="44" height="40" rx="8" fill="#FFFFFF" />
      <Rect x="20" y="42" width="44" height="6" fill="#A7F3D0" />
      <Rect x="39" y="32" width="6" height="40" fill="#A7F3D0" />
      {/* Express Tag */}
      <Rect x="54" y="50" width="42" height="24" rx="12" fill="#065F46" />
      <Circle cx="66" cy="62" r="5" fill="#34D399" />
      <Rect x="75" y="59" width="14" height="6" rx="3" fill="#FFFFFF" />
    </Svg>
  );
}

const BANNER_COUNT = 3;
const AUTO_ADVANCE_MS = 3500;

/**
 * Swipeable promotional banners highlighting Healthcare savings, Best Skin Care, and Free Delivery.
 */
export const PromoBannerCarousel = memo(function PromoBannerCarousel({
  onSelectCategory,
}: PromoBannerCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (isDraggingRef.current) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % BANNER_COUNT;
        scrollRef.current?.scrollTo({
          x: next * (BANNER_WIDTH + BANNER_GAP),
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
    const index = Math.round(offsetX / (BANNER_WIDTH + BANNER_GAP));
    setActiveIndex(Math.max(0, Math.min(BANNER_COUNT - 1, index)));
  };

  return (
    <View className="mt-5">
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={BANNER_WIDTH + BANNER_GAP}
        snapToAlignment="start"
        contentContainerStyle={{ paddingHorizontal: 16, gap: BANNER_GAP }}
        onScrollBeginDrag={() => {
          isDraggingRef.current = true;
        }}
        onMomentumScrollEnd={handleMomentumEnd}>
        {/* Card 1: Up to 45% Off on Healthcare */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onSelectCategory('fever-pain')}
          style={{ width: BANNER_WIDTH }}
          className="relative h-[142px] overflow-hidden rounded-3xl">
          <Svg
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <Defs>
              <LinearGradient id="promoHealth" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#0284C7" />
                <Stop offset="1" stopColor="#0B4F71" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#promoHealth)" />
          </Svg>

          <View className="flex-1 flex-row items-center justify-between px-5 py-4">
            <View className="flex-1 pr-2">
              <View className="self-start rounded-full bg-[#FDE047] px-2.5 py-0.5">
                <Text className="text-[10px] font-extrabold tracking-wide text-[#18181B]">
                  UP TO 45% OFF
                </Text>
              </View>
              <Text className="mt-2 text-[20px] font-extrabold leading-[24px] text-white">
                Healthcare &{'\n'}Daily Care
              </Text>
              <View className="mt-2 flex-row items-center">
                <Text className="text-[12px] font-semibold text-[#E0F2FE]">Shop essentials</Text>
                <ArrowRight size={13} color="#E0F2FE" strokeWidth={2.5} style={{ marginLeft: 4 }} />
              </View>
            </View>
            <HealthcareIllustration />
          </View>
        </TouchableOpacity>

        {/* Card 2: Best Skin Care */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onSelectCategory('skin-derma')}
          style={{ width: BANNER_WIDTH }}
          className="relative h-[142px] overflow-hidden rounded-3xl">
          <Svg
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <Defs>
              <LinearGradient id="promoSkin" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#BE185D" />
                <Stop offset="1" stopColor="#7E22CE" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#promoSkin)" />
          </Svg>

          <View className="flex-1 flex-row items-center justify-between px-5 py-4">
            <View className="flex-1 pr-2">
              <View className="flex-row items-center self-start rounded-full bg-white/20 px-2.5 py-0.5">
                <Sparkles size={10} color="#FDE68A" strokeWidth={2.5} />
                <Text className="ml-1 text-[10px] font-extrabold tracking-wide text-white">
                  DERMA CURATED
                </Text>
              </View>
              <Text className="mt-2 text-[20px] font-extrabold leading-[24px] text-white">
                Best Skin Care{'\n'}& Cleansers
              </Text>
              <View className="mt-2 flex-row items-center">
                <Text className="text-[12px] font-semibold text-[#FCE7F3]">Explore skin care</Text>
                <ArrowRight size={13} color="#FCE7F3" strokeWidth={2.5} style={{ marginLeft: 4 }} />
              </View>
            </View>
            <SkinCareIllustration />
          </View>
        </TouchableOpacity>

        {/* Card 3: Free Delivery Above 499 */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onSelectCategory('vitamins')}
          style={{ width: BANNER_WIDTH }}
          className="relative h-[142px] overflow-hidden rounded-3xl">
          <Svg
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <Defs>
              <LinearGradient id="promoDelivery" x1="0" y1="0" x2="1" y2="1">
                <Stop offset="0" stopColor="#059669" />
                <Stop offset="1" stopColor="#0F766E" />
              </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100" height="100" fill="url(#promoDelivery)" />
          </Svg>

          <View className="flex-1 flex-row items-center justify-between px-5 py-4">
            <View className="flex-1 pr-2">
              <View className="flex-row items-center self-start rounded-full bg-[#D1FAE5] px-2.5 py-0.5">
                <Truck size={11} color="#065F46" strokeWidth={2.4} />
                <Text className="ml-1 text-[10px] font-extrabold tracking-wide text-[#065F46]">
                  FREE DELIVERY
                </Text>
              </View>
              <Text className="mt-2 text-[20px] font-extrabold leading-[24px] text-white">
                Zero Fee Above{'\n'}₹499 Orders
              </Text>
              <Text className="mt-1.5 text-[12px] font-medium text-[#D1FAE5]">
                Doorstep delivery in 25 mins
              </Text>
            </View>
            <FreeDeliveryIllustration />
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Dots */}
      <View className="mt-2.5 flex-row items-center justify-center gap-1.5">
        {[0, 1, 2].map((idx) => (
          <View
            key={idx}
            className={`h-1.5 rounded-full ${
              activeIndex === idx ? 'w-5 bg-[#009DE0]' : 'w-1.5 bg-[#D4D4D8]'
            }`}
          />
        ))}
      </View>
    </View>
  );
});

interface WellnessCardConfig {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CareCategoryId;
  gradStart: string;
  gradEnd: string;
  bottleOneColor: string;
  bottleTwoColor: string;
}

const WELLNESS_CARDS: WellnessCardConfig[] = [
  {
    id: 'daily-multi',
    title: 'Daily Multivitamins',
    subtitle: 'Energy & Immunity',
    categoryId: 'vitamins',
    gradStart: '#E8F7FE',
    gradEnd: '#D6F3E8',
    bottleOneColor: '#F59E0B',
    bottleTwoColor: '#0284C7',
  },
  {
    id: 'bone-calcium',
    title: 'Calcium & D3',
    subtitle: 'Bone & Joint Care',
    categoryId: 'vitamins',
    gradStart: '#F3EEFF',
    gradEnd: '#E5F2FF',
    bottleOneColor: '#6366F1',
    bottleTwoColor: '#EC4899',
  },
  {
    id: 'protein-fitness',
    title: 'Protein & Whey',
    subtitle: 'Strength & Recovery',
    categoryId: 'gut-care',
    gradStart: '#FFF1E6',
    gradEnd: '#FDE8EF',
    bottleOneColor: '#EA580C',
    bottleTwoColor: '#1E293B',
  },
  {
    id: 'omega-magnesium',
    title: 'Magnesium & Sleep',
    subtitle: 'Calm & Heart Health',
    categoryId: 'heart-bp',
    gradStart: '#E7FAF5',
    gradEnd: '#E6F0FE',
    bottleOneColor: '#0D9488',
    bottleTwoColor: '#4F46E5',
  },
];

function DualSupplementArtwork({ colorOne, colorTwo }: { colorOne: string; colorTwo: string }) {
  return (
    <Svg width="112" height="64" viewBox="0 0 112 64" fill="none">
      {/* Left Jar */}
      <Rect x="16" y="16" width="32" height="42" rx="7" fill="#FFFFFF" />
      <Rect x="20" y="9" width="24" height="8" rx="3" fill={colorOne} />
      <Rect x="21" y="25" width="22" height="22" rx="4" fill={colorOne} fillOpacity={0.18} />
      <Circle cx="32" cy="36" r="5" fill={colorOne} />

      {/* Right Jar */}
      <Rect x="62" y="13" width="34" height="45" rx="8" fill="#FFFFFF" />
      <Rect x="66" y="6" width="26" height="8" rx="3" fill={colorTwo} />
      <Rect x="67" y="23" width="24" height="23" rx="4" fill={colorTwo} fillOpacity={0.16} />
      <Rect x="73" y="30" width="12" height="4" rx="2" fill={colorTwo} />
      <Rect x="77" y="26" width="4" height="12" rx="2" fill={colorTwo} />
    </Svg>
  );
}

/**
 * 2x2 showcase inspired by supplement cards, styled with PharmacyWala dual-tone pastel artwork.
 */
export const WellnessShowcaseSection = memo(function WellnessShowcaseSection({
  onSelectCategory,
}: {
  onSelectCategory: (categoryId: CareCategoryId) => void;
}) {
  return (
    <View className="mt-7 px-4">
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-[19px] font-extrabold tracking-tight text-[#202125]">
          Daily Wellness & Nutrition
        </Text>
        <Text className="text-[12px] font-semibold text-[#009DE0]">Up to 45% off</Text>
      </View>

      <View className="flex-row flex-wrap justify-between gap-y-3.5">
        {WELLNESS_CARDS.map((card) => (
          <TouchableOpacity
            key={card.id}
            onPress={() => onSelectCategory(card.categoryId)}
            activeOpacity={0.82}
            style={{ width: '48.3%' }}>
            <View className="relative h-[90px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#ECECEF]">
              <Svg
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
                style={{ position: 'absolute', inset: 0 }}>
                <Defs>
                  <LinearGradient id={`grad-${card.id}`} x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0" stopColor={card.gradStart} />
                    <Stop offset="1" stopColor={card.gradEnd} />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100" height="100" fill={`url(#grad-${card.id})`} />
              </Svg>
              <DualSupplementArtwork
                colorOne={card.bottleOneColor}
                colorTwo={card.bottleTwoColor}
              />
            </View>
            <Text className="mt-1.5 text-center text-[13.5px] font-bold text-[#202125]">
              {card.title}
            </Text>
            <Text className="text-center text-[11px] font-medium text-[#71717A]">
              {card.subtitle}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
});

const TRUST_ITEMS = [
  {
    id: 'authentic',
    title: '100% Authentic',
    sub: 'Licensed pharmacies',
    bg: '#ECFDF3',
    icon: <BadgeCheck size={20} color="#16A34A" strokeWidth={2.2} />,
  },
  {
    id: 'rx',
    title: 'Rx Verified',
    sub: 'Pharmacist check',
    bg: '#E8F7FD',
    icon: <ShieldCheck size={20} color="#0284C7" strokeWidth={2.2} />,
  },
  {
    id: 'seal',
    title: 'Sealed & Safe',
    sub: 'Contactless drop',
    bg: '#FFF4E8',
    icon: <PackageCheck size={20} color="#EA580C" strokeWidth={2.2} />,
  },
  {
    id: 'pay',
    title: 'Secure Pay',
    sub: 'Encrypted UPI',
    bg: '#F4EFFD',
    icon: <Lock size={20} color="#7C3AED" strokeWidth={2.2} />,
  },
];

/**
 * 4-card PharmacyWala care promise strip highlighting authenticity, Rx checks, and safe delivery.
 */
export const TrustPromiseStrip = memo(function TrustPromiseStrip() {
  return (
    <View className="mt-7 px-4">
      <Text className="mb-3 text-[16px] font-extrabold tracking-tight text-[#202125]">
        The PharmacyWala Promise
      </Text>

      <View className="flex-row justify-between gap-2">
        {TRUST_ITEMS.map((item) => (
          <View
            key={item.id}
            className="flex-1 items-center rounded-2xl border border-[#ECECEF] bg-[#FAFAFA] px-1.5 py-3">
            <View
              style={{ backgroundColor: item.bg }}
              className="mb-2 h-10 w-10 items-center justify-center rounded-xl">
              {item.icon}
            </View>
            <Text className="text-center text-[11.5px] font-bold leading-[14px] text-[#202125]">
              {item.title}
            </Text>
            <Text className="mt-0.5 text-center text-[10px] leading-[13px] text-[#71717A]">
              {item.sub}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
});
