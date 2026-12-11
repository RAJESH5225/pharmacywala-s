import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Mail, ShieldCheck, Store, X } from 'lucide-react-native';

import { OnboardingButton } from '@/components/onboarding/OnboardingPrimitives';
import { WelcomeCollage } from '@/components/onboarding/WelcomeCollage';
import { useOnboardingStore } from '@/store/onboardingStore';

export default function WelcomeScreen() {
  const router = useRouter();
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  const handleContinueEmail = () => {
    setShowOptions(false);
    router.push('/onboarding/email');
  };

  const handleExploreGuest = () => {
    setShowOptions(false);
    completeOnboarding();
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['bottom']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 12}>
        <WelcomeCollage />

        <View className="shrink-0 bg-white px-5 pb-4 pt-1">
          <View className="items-center">
            <View className="mb-1.5 flex-row items-center gap-1.5">
              <View className="h-6 w-6 items-center justify-center rounded-lg bg-[#009DE0]">
                <ShieldCheck size={14} color="#FFFFFF" strokeWidth={2.5} />
              </View>
              <Text className="text-[22px] font-extrabold italic tracking-tight text-[#202125]">
                PharmacyWala
              </Text>
            </View>

            <Text className="mt-1 text-center text-[31px] font-extrabold leading-[36px] tracking-tight text-[#202125]">
              Medicines & care,{'\n'}delivered
            </Text>
          </View>

          <View className="mt-6 gap-3">
            <OnboardingButton
              title="Continue with Email"
              variant="dark"
              leftIcon={<Mail size={19} color="#FFFFFF" strokeWidth={2.2} />}
              onPress={handleContinueEmail}
            />
            <OnboardingButton
              title="Other options"
              variant="soft"
              onPress={() => setShowOptions(true)}
            />
          </View>

          <Text className="mt-5 px-4 text-center text-[12px] leading-[18px] text-[#71717A]">
            Please visit{' '}
            <Text
              onPress={() => setShowPrivacy(true)}
              className="font-medium text-[#3F3F46] underline">
              Privacy Statement
            </Text>{' '}
            to learn about personal data processing at PharmacyWala.
          </Text>
        </View>
      </KeyboardAvoidingView>

      {/* Other Options Sheet */}
      <Modal
        visible={showOptions}
        transparent
        animationType="slide"
        onRequestClose={() => setShowOptions(false)}>
        <View className="flex-1 justify-end bg-black/40">
          <Pressable className="flex-1" onPress={() => setShowOptions(false)} />
          <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-[20px] font-bold text-[#202125]">Sign in or get started</Text>
              <TouchableOpacity
                onPress={() => setShowOptions(false)}
                className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
                <X size={18} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>
            <View className="gap-3">
              <OnboardingButton
                title="Sign up with Email & OTP"
                variant="sky"
                leftIcon={<Mail size={18} color="#18202C" strokeWidth={2.2} />}
                onPress={handleContinueEmail}
              />
              <OnboardingButton
                title="Browse pharmacy catalog first"
                variant="soft"
                leftIcon={<Store size={18} color="#202125" strokeWidth={2.2} />}
                onPress={handleExploreGuest}
              />
            </View>
          </SafeAreaView>
        </View>
      </Modal>

      {/* Privacy Statement Modal */}
      <Modal
        visible={showPrivacy}
        transparent
        animationType="fade"
        onRequestClose={() => setShowPrivacy(false)}>
        <View className="flex-1 items-center justify-center bg-black/45 px-5">
          <View className="w-full rounded-3xl bg-white p-6">
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-[19px] font-bold text-[#202125]">Privacy Statement</Text>
              <TouchableOpacity
                onPress={() => setShowPrivacy(false)}
                className="h-8 w-8 items-center justify-center rounded-full bg-[#F5F4F0]">
                <X size={16} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>
            <Text className="text-[14px] leading-[21px] text-[#52525B]">
              PharmacyWala uses your verified email address, name, mobile number, and delivery
              address solely to fulfill medicine orders, coordinate courier handoffs, and send
              prescription or order status updates.
            </Text>
            <View className="mt-5">
              <OnboardingButton
                title="Got it"
                variant="sky"
                onPress={() => setShowPrivacy(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
