import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ShieldCheck } from 'lucide-react-native';

import {
  CircleIconButton,
  InsetTextInput,
  OnboardingButton,
  OnboardingScreenWrapper,
} from '@/components/onboarding/OnboardingPrimitives';
import { useOnboardingStore } from '@/store/onboardingStore';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailScreen() {
  const router = useRouter();
  const storedEmail = useOnboardingStore((s) => s.email);
  const setEmail = useOnboardingStore((s) => s.setEmail);

  const [value, setValue] = useState(storedEmail);
  const [touched, setTouched] = useState(false);

  const trimmed = value.trim();
  const isValid = useMemo(() => EMAIL_REGEX.test(trimmed), [trimmed]);
  const errorText =
    touched && trimmed.length > 0 && !isValid ? 'Enter a valid email address' : undefined;

  const handleContinue = () => {
    setTouched(true);
    if (!isValid) return;
    setEmail(trimmed.toLowerCase());
    router.push('/onboarding/otp');
  };

  return (
    <OnboardingScreenWrapper
      header={
        <View className="px-5 pb-3 pt-2">
          <CircleIconButton onPress={() => router.back()} />
        </View>
      }
      footer={
        <OnboardingButton
          title="Send verification code"
          disabled={!isValid}
          onPress={handleContinue}
        />
      }>
      <Text className="text-[30px] font-extrabold tracking-tight text-[#202125]">
        What&apos;s your email?
      </Text>
      <Text className="mt-2 text-[15px] leading-[22px] text-[#52525B]">
        We&apos;ll send a 6-digit verification code to sign in or create your PharmacyWala account.
      </Text>

      <View className="mt-6">
        <InsetTextInput
          label="Email address"
          value={value}
          onChangeText={(text) => {
            setValue(text);
            if (!touched && text.length > 3) setTouched(true);
          }}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          autoFocus
          clearable
          returnKeyType="done"
          onSubmitEditing={handleContinue}
          error={errorText}
        />
      </View>

      <View className="mt-5 flex-row items-center rounded-2xl bg-[#F5F4F0] px-4 py-3">
        <ShieldCheck size={18} color="#0B5E82" strokeWidth={2} />
        <Text className="ml-2.5 flex-1 text-[13px] leading-[18px] text-[#52525B]">
          No password needed. Your email keeps your prescriptions and orders secure.
        </Text>
      </View>
    </OnboardingScreenWrapper>
  );
}
