import React, { useState } from 'react';
import { Modal, Pressable, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LocateFixed, Map as MapIcon, MapPin, X } from 'lucide-react-native';

import { MedicalStorefrontIllustration } from '@/components/onboarding/MedicalStorefrontIllustration';
import {
  CircleIconButton,
  InsetTextInput,
  OnboardingButton,
  OnboardingScreenWrapper,
} from '@/components/onboarding/OnboardingPrimitives';
import { useOnboardingStore } from '@/store/onboardingStore';

const SUGGESTED_LOCATIONS = [
  {
    street: 'MG Road 42, Indiranagar, Bengaluru',
    pincode: '560038',
  },
  {
    street: 'Sector 14, Park Street 18, Gurugram',
    pincode: '122001',
  },
  {
    street: 'Hill Road 24, Bandra West, Mumbai',
    pincode: '400050',
  },
];

export default function AddAddressScreen() {
  const router = useRouter();
  const storedAddress = useOnboardingStore((s) => s.address);
  const setAddressDetails = useOnboardingStore((s) => s.setAddressDetails);
  const completeOnboarding = useOnboardingStore((s) => s.completeOnboarding);

  const [street, setStreet] = useState(storedAddress.street);
  const [pincode, setPincode] = useState(storedAddress.pincode);
  const [mapModalOpen, setMapModalOpen] = useState(false);

  const cleanPincode = pincode.replace(/\D/g, '').slice(0, 6);
  const isValid = street.trim().length > 2 && cleanPincode.length === 6;

  const handleContinue = () => {
    if (!isValid) return;
    setAddressDetails(street.trim(), cleanPincode);
    completeOnboarding();
  };

  const handleSelectSuggested = (item: (typeof SUGGESTED_LOCATIONS)[number]) => {
    setStreet(item.street);
    setPincode(item.pincode);
    setMapModalOpen(false);
  };

  return (
    <OnboardingScreenWrapper
      header={
        <View className="px-5 pb-3 pt-2">
          <CircleIconButton onPress={() => router.back()} />
        </View>
      }>
      <Text className="text-[30px] font-extrabold tracking-tight text-[#202125]">
        Add new address
      </Text>

      <View className="mt-6 gap-3.5">
        <InsetTextInput
          label="Street name and number"
          value={street}
          onChangeText={setStreet}
          placeholder="e.g. MG Road 42, Indiranagar"
          clearable
          returnKeyType="next"
        />

        <InsetTextInput
          label="Pincode"
          value={cleanPincode}
          onChangeText={(text) => setPincode(text.replace(/\D/g, '').slice(0, 6))}
          placeholder="e.g. 560038"
          keyboardType="number-pad"
          maxLength={6}
          clearable
          returnKeyType="done"
          onSubmitEditing={handleContinue}
        />
      </View>

      <View className="mt-5">
        <OnboardingButton title="Continue" disabled={!isValid} onPress={handleContinue} />
      </View>

      <View className="my-4 flex-row items-center">
        <View className="h-[1px] flex-1 bg-[#E4E4E7]" />
        <Text className="mx-3 text-[13px] font-medium text-[#71717A]">or</Text>
        <View className="h-[1px] flex-1 bg-[#E4E4E7]" />
      </View>

      <OnboardingButton
        title="Set location on a map"
        variant="softBlue"
        leftIcon={<MapIcon size={18} color="#0B5E82" strokeWidth={2} />}
        onPress={() => setMapModalOpen(true)}
      />

      <View className="mt-auto pt-4">
        <MedicalStorefrontIllustration />
      </View>

      {/* Interactive Map Pin Preview Sheet */}
      <Modal
        visible={mapModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setMapModalOpen(false)}>
        <View className="flex-1 justify-end bg-black/40">
          <Pressable className="flex-1" onPress={() => setMapModalOpen(false)} />
          <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-[20px] font-bold text-[#202125]">Pin delivery location</Text>
              <TouchableOpacity
                onPress={() => setMapModalOpen(false)}
                className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
                <X size={18} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>

            <View className="mb-4 h-36 items-center justify-center rounded-2xl border border-[#CBEFFD] bg-[#EBF8FD]">
              <View className="h-11 w-11 items-center justify-center rounded-full bg-[#009DE0] shadow-sm">
                <MapPin size={22} color="#FFFFFF" strokeWidth={2.2} />
              </View>
              <Text className="mt-2 text-[13px] font-medium text-[#0B5E82]">
                Choose a nearby detected pin below
              </Text>
            </View>

            <View className="gap-2.5">
              {SUGGESTED_LOCATIONS.map((loc) => (
                <TouchableOpacity
                  key={loc.street}
                  onPress={() => handleSelectSuggested(loc)}
                  activeOpacity={0.75}
                  className="flex-row items-center rounded-2xl border border-[#E4E4E7] bg-white px-4 py-3.5">
                  <LocateFixed size={18} color="#009DE0" strokeWidth={2} />
                  <View className="ml-3 flex-1">
                    <Text className="text-[15px] font-semibold text-[#202125]">{loc.street}</Text>
                    <Text className="text-[13px] text-[#71717A]">Pincode {loc.pincode}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </OnboardingScreenWrapper>
  );
}
