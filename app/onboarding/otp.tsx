import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, MailCheck, RotateCcw } from 'lucide-react-native';

import {
  CircleIconButton,
  OnboardingButton,
  OnboardingScreenWrapper,
} from '@/components/onboarding/OnboardingPrimitives';
import { useOnboardingStore } from '@/store/onboardingStore';

const OTP_LENGTH = 6;
const RESEND_COOLDOWN_SEC = 30;

export default function OtpScreen() {
  const router = useRouter();
  const email = useOnboardingStore((s) => s.email) || 'you@example.com';
  const setEmailVerified = useOnboardingStore((s) => s.setEmailVerified);

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(RESEND_COOLDOWN_SEC);
  const [resentNotice, setResentNotice] = useState<boolean>(false);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const code = digits.join('');
  const isComplete = code.length === OTP_LENGTH;

  const handleDigitChange = (text: string, index: number) => {
    const cleaned = text.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    // Handle pasting multiple digits at once
    if (cleaned.length > 1) {
      const next = [...digits];
      for (let offset = 0; offset < cleaned.length && index + offset < OTP_LENGTH; offset++) {
        next[index + offset] = cleaned[offset];
      }
      setDigits(next);
      const targetIndex = Math.min(index + cleaned.length, OTP_LENGTH - 1);
      inputRefs.current[targetIndex]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setDigits(Array(OTP_LENGTH).fill(''));
    setSecondsLeft(RESEND_COOLDOWN_SEC);
    setResentNotice(true);
    inputRefs.current[0]?.focus();
    setTimeout(() => setResentNotice(false), 3000);
  };

  const handleVerify = () => {
    if (!isComplete) return;
    setEmailVerified(true);
    router.push('/onboarding/profile');
  };

  return (
    <OnboardingScreenWrapper
      header={
        <View className="px-5 pb-3 pt-2">
          <CircleIconButton onPress={() => router.back()} />
        </View>
      }
      footer={
        <OnboardingButton title="Verify & Continue" disabled={!isComplete} onPress={handleVerify} />
      }>
      <Text className="text-[30px] font-extrabold tracking-tight text-[#202125]">
        Check your email
      </Text>
      <Text className="mt-2 text-[15px] leading-[22px] text-[#52525B]">
        We sent a 6-digit verification code to{' '}
        <Text className="font-semibold text-[#202125]">{email}</Text>
      </Text>

      <TouchableOpacity
        onPress={() => router.back()}
        activeOpacity={0.7}
        className="mt-2 self-start">
        <Text className="text-[14px] font-semibold text-[#009DE0]">Change email address</Text>
      </TouchableOpacity>

      <View className="mt-7 flex-row justify-between gap-2">
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;
          const isFilled = digit.length > 0;
          return (
            <Pressable
              key={index}
              onPress={() => inputRefs.current[index]?.focus()}
              className={`h-14 flex-1 items-center justify-center rounded-2xl border ${
                isFocused
                  ? 'border-[1.8px] border-[#009DE0] bg-white'
                  : isFilled
                    ? 'border-[#202125] bg-[#FAFAFA]'
                    : 'border-[#D8D8DC] bg-white'
              }`}>
              <TextInput
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                value={digit}
                onChangeText={(text) => handleDigitChange(text, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                onFocus={() => setFocusedIndex(index)}
                keyboardType="number-pad"
                maxLength={OTP_LENGTH}
                autoFocus={index === 0}
                selectTextOnFocus
                textAlign="center"
                className="h-full w-full text-center text-[22px] font-bold text-[#202125]"
              />
            </Pressable>
          );
        })}
      </View>

      <View className="mt-6 flex-row items-center justify-between">
        <TouchableOpacity
          onPress={handleResend}
          disabled={secondsLeft > 0}
          activeOpacity={0.7}
          className="flex-row items-center">
          <RotateCcw size={15} color={secondsLeft > 0 ? '#A1A1AA' : '#009DE0'} strokeWidth={2.2} />
          <Text
            className={`ml-1.5 text-[14px] font-semibold ${
              secondsLeft > 0 ? 'text-[#71717A]' : 'text-[#009DE0]'
            }`}>
            {secondsLeft > 0
              ? `Resend code in 0:${secondsLeft.toString().padStart(2, '0')}`
              : 'Resend code'}
          </Text>
        </TouchableOpacity>

        {resentNotice ? (
          <View className="flex-row items-center">
            <CheckCircle2 size={15} color="#16A34A" strokeWidth={2.2} />
            <Text className="ml-1 text-[13px] font-medium text-[#16A34A]">Code resent</Text>
          </View>
        ) : null}
      </View>

      <View className="mt-7 flex-row items-center rounded-2xl bg-[#F5F4F0] px-4 py-3">
        <MailCheck size={18} color="#0B5E82" strokeWidth={2} />
        <Text className="ml-2.5 flex-1 text-[13px] leading-[18px] text-[#52525B]">
          Frontend preview: enter any 6 digits (e.g. 123456) to proceed to signup details.
        </Text>
      </View>
    </OnboardingScreenWrapper>
  );
}
