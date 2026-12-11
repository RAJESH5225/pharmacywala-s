import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';

import {
  CircleIconButton,
  OnboardingButton,
  OnboardingScreenWrapper,
} from '@/components/onboarding/OnboardingPrimitives';
import { useOnboardingStore } from '@/store/onboardingStore';

/**
 * Formats a 10-digit Indian mobile number with a space after the first 5 digits (`XXXXX XXXXX`).
 */
function formatIndianPhone(digits: string): string {
  const clean = digits.replace(/\D/g, '').slice(0, 10);
  if (clean.length <= 5) return clean;
  return `${clean.slice(0, 5)} ${clean.slice(5)}`;
}

export default function MobileNumberScreen() {
  const router = useRouter();
  const storedPhone = useOnboardingStore((s) => s.phoneNumber);
  const setPhoneNumber = useOnboardingStore((s) => s.setPhoneNumber);

  const [digits, setDigits] = useState(storedPhone.replace(/\D/g, '').slice(0, 10));
  const [focused, setFocused] = useState(true);

  const formattedValue = formatIndianPhone(digits);
  const isValid = digits.length === 10;

  const handleChange = (text: string) => {
    setDigits(text.replace(/\D/g, '').slice(0, 10));
  };

  const handleContinue = () => {
    if (!isValid) return;
    setPhoneNumber(digits);
    router.push('/onboarding/address');
  };

  return (
    <OnboardingScreenWrapper
      header={
        <View className="px-5 pb-3 pt-2">
          <CircleIconButton onPress={() => router.back()} />
        </View>
      }
      footer={<OnboardingButton title="Continue" disabled={!isValid} onPress={handleContinue} />}>
      <Text className="text-[30px] font-extrabold tracking-tight text-[#202125]">
        Mobile number
      </Text>
      <Text className="mt-2 text-[15px] leading-[22px] text-[#52525B]">
        We&apos;ll use your number only if we need to contact you about your order.
      </Text>

      <View className="mt-6 flex-row items-stretch gap-2.5">
        <View className="min-h-[60px] flex-row items-center justify-center rounded-2xl border border-[#D8D8DC] bg-[#F5F4F0] px-3">
          <Text className="mr-1.5 text-[16px]">🇮🇳</Text>
          <Text className="text-[15px] font-semibold text-[#202125]">+91</Text>
        </View>

        <View
          className={`min-h-[60px] flex-1 justify-center rounded-2xl px-4 py-2 ${
            focused
              ? 'border-[1.5px] border-[#009DE0] bg-white'
              : 'border border-[#D8D8DC] bg-white'
          }`}>
          <Text
            className={`text-[12px] font-medium ${focused ? 'text-[#0B5E82]' : 'text-[#71717A]'}`}>
            Phone number
          </Text>
          <View className="mt-0.5 flex-row items-center">
            <TextInput
              value={formattedValue}
              onChangeText={handleChange}
              placeholder="98765 43210"
              placeholderTextColor="#A1A1AA"
              keyboardType="number-pad"
              autoComplete="tel"
              autoFocus
              maxLength={11}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              returnKeyType="done"
              onSubmitEditing={handleContinue}
              className="flex-1 p-0 text-[16px] font-medium tracking-wide text-[#202125]"
            />
            {digits.length > 0 ? (
              <Pressable
                onPress={() => setDigits('')}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Clear phone number"
                className="ml-2 h-6 w-6 items-center justify-center rounded-full bg-[#D4D4D8]">
                <X size={14} color="#FFFFFF" strokeWidth={2.5} />
              </Pressable>
            ) : null}
          </View>
        </View>
      </View>
    </OnboardingScreenWrapper>
  );
}
