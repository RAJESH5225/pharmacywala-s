import { Stack } from 'expo-router';
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';
import { MapPin, Phone, RotateCcw, UserCheck } from 'lucide-react-native';

import { Container } from '@/components/Container';
import { OnboardingButton } from '@/components/onboarding/OnboardingPrimitives';
import { useOnboardingStore } from '@/store/onboardingStore';

function formatDisplayPhone(digits: string): string {
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export default function Home() {
  const firstName = useOnboardingStore((s) => s.firstName);
  const lastName = useOnboardingStore((s) => s.lastName);
  const email = useOnboardingStore((s) => s.email);
  const phoneNumber = useOnboardingStore((s) => s.phoneNumber);
  const address = useOnboardingStore((s) => s.address);
  const resetOnboarding = useOnboardingStore((s) => s.resetOnboarding);

  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Guest User';

  const handleRestartOnboarding = () => {
    resetOnboarding();
  };

  return (
    <>
      <Stack.Screen options={{ title: 'PharmacyWala' }} />
      <Container>
        <KeyboardAvoidingView
          className="flex-1"
          behavior="padding"
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 12}>
          <View className="flex-1 justify-between py-4">
            <View>
              <Text className="text-[28px] font-extrabold tracking-tight text-[#202125]">
                Welcome, {fullName}
              </Text>
              <Text className="mt-1 text-[15px] text-[#52525B]">
                Your PharmacyWala client profile is ready to order medicines.
              </Text>

              <View className="mt-6 gap-3 rounded-3xl border border-[#E4E4E7] bg-[#FAFAFA] p-5">
                <View className="flex-row items-center">
                  <UserCheck size={18} color="#009DE0" strokeWidth={2.2} />
                  <Text className="ml-2.5 text-[15px] font-semibold text-[#202125]">
                    {email || 'No email set (Guest mode)'}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <Phone size={18} color="#009DE0" strokeWidth={2.2} />
                  <Text className="ml-2.5 text-[15px] font-medium text-[#3F3F46]">
                    {phoneNumber
                      ? `🇮🇳 +91 ${formatDisplayPhone(phoneNumber)}`
                      : 'No mobile number added'}
                  </Text>
                </View>

                <View className="flex-row items-start">
                  <MapPin size={18} color="#009DE0" strokeWidth={2.2} />
                  <View className="ml-2.5 flex-1">
                    <Text className="text-[15px] font-medium text-[#3F3F46]">
                      {address.street
                        ? `${address.street}${address.pincode ? ` - ${address.pincode}` : ''}`
                        : 'No delivery address added'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            <OnboardingButton
              title="Restart Onboarding Flow"
              variant="soft"
              leftIcon={<RotateCcw size={18} color="#202125" strokeWidth={2.2} />}
              onPress={handleRestartOnboarding}
            />
          </View>
        </KeyboardAvoidingView>
      </Container>
    </>
  );
}
