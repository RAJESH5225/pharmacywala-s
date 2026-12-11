import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import {
  CircleIconButton,
  InsetTextInput,
  OnboardingButton,
  OnboardingScreenWrapper,
} from '@/components/onboarding/OnboardingPrimitives';
import { useOnboardingStore } from '@/store/onboardingStore';

export default function ProfileDetailsScreen() {
  const router = useRouter();
  const email = useOnboardingStore((s) => s.email) || 'you@example.com';
  const storedFirstName = useOnboardingStore((s) => s.firstName);
  const storedLastName = useOnboardingStore((s) => s.lastName);
  const setProfileNames = useOnboardingStore((s) => s.setProfileNames);

  const [firstName, setFirstName] = useState(storedFirstName);
  const [lastName, setLastName] = useState(storedLastName);

  const isValid = firstName.trim().length > 0 && lastName.trim().length > 0;

  const handleContinue = () => {
    if (!isValid) return;
    setProfileNames(firstName.trim(), lastName.trim());
    router.push('/onboarding/phone');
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
        Profile details
      </Text>

      <View className="mt-6 gap-4">
        <InsetTextInput label="Email" value={email} disabled />

        <InsetTextInput
          label="First name"
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Enter first name"
          maxLength={100}
          showCounter
          clearable
          autoCapitalize="words"
          autoComplete="given-name"
          returnKeyType="next"
        />

        <InsetTextInput
          label="Last name"
          value={lastName}
          onChangeText={setLastName}
          placeholder="Enter last name"
          maxLength={100}
          showCounter
          clearable
          autoCapitalize="words"
          autoComplete="family-name"
          returnKeyType="done"
          onSubmitEditing={handleContinue}
        />
      </View>
    </OnboardingScreenWrapper>
  );
}
