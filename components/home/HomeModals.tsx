import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import {
  BedDouble,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  FileText,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  PhoneCall,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  Truck,
  UserCheck,
  X,
} from 'lucide-react-native';

import { AnimatedHumanLabsLogo } from '@/components/home/AnimatedHumanLabsLogo';
import { InsetTextInput, OnboardingButton } from '@/components/onboarding/OnboardingPrimitives';
import { useCartStore } from '@/store/cartStore';
import { DeliveryLocationType, useOnboardingStore } from '@/store/onboardingStore';

export type QuickActionKind = 'packages' | 'call' | 'whatsapp' | 'prescription' | null;

const LOCATION_TYPE_CHIPS: {
  type: DeliveryLocationType;
  label: string;
  icon: (active: boolean) => React.ReactNode;
}[] = [
  {
    type: 'apartment',
    label: 'Apartment',
    icon: (active) => (
      <Building2 size={15} color={active ? '#0B5E82' : '#52525B'} strokeWidth={2} />
    ),
  },
  {
    type: 'house',
    label: 'House',
    icon: (active) => <Home size={15} color={active ? '#0B5E82' : '#52525B'} strokeWidth={2} />,
  },
  {
    type: 'office',
    label: 'Office',
    icon: (active) => (
      <Briefcase size={15} color={active ? '#0B5E82' : '#52525B'} strokeWidth={2} />
    ),
  },
  {
    type: 'hotel',
    label: 'Hotel',
    icon: (active) => (
      <BedDouble size={15} color={active ? '#0B5E82' : '#52525B'} strokeWidth={2} />
    ),
  },
  {
    type: 'other',
    label: 'Other',
    icon: (active) => <MapPin size={15} color={active ? '#0B5E82' : '#52525B'} strokeWidth={2} />,
  },
];

function formatIndianPhoneDisplay(digits: string): string {
  if (!digits) return 'Not added';
  const clean = digits.replace(/\D/g, '').slice(0, 10);
  if (clean.length <= 5) return `+91 ${clean}`;
  return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
}

interface AddressModalProps {
  visible: boolean;
  onClose: () => void;
}

export function AddressSheetModal({ visible, onClose }: AddressModalProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      {visible ? <AddressSheetBody onClose={onClose} /> : null}
    </Modal>
  );
}

function AddressSheetBody({ onClose }: { onClose: () => void }) {
  const address = useOnboardingStore((s) => s.address);
  const setAddressDetails = useOnboardingStore((s) => s.setAddressDetails);
  const setLocationType = useOnboardingStore((s) => s.setLocationType);

  const [street, setStreet] = useState(address.street);
  const [pincode, setPincode] = useState(address.pincode);

  const cleanPincode = pincode.replace(/\D/g, '').slice(0, 6);
  const isValid = street.trim().length > 2 && cleanPincode.length === 6;

  const handleSave = () => {
    if (!isValid) return;
    setAddressDetails(street.trim(), cleanPincode);
    onClose();
  };

  return (
    <View className="flex-1 justify-end bg-black/40">
      <Pressable className="flex-1" onPress={onClose} />
      <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-[20px] font-bold text-[#202125]">Delivery address</Text>
          <TouchableOpacity
            onPress={onClose}
            className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
            <X size={18} color="#202125" strokeWidth={2.2} />
          </TouchableOpacity>
        </View>

        <View className="gap-3">
          <InsetTextInput
            label="Street name and number"
            value={street}
            onChangeText={setStreet}
            placeholder="e.g. MG Road 42, Indiranagar"
            clearable
          />
          <InsetTextInput
            label="Pincode"
            value={cleanPincode}
            onChangeText={(text) => setPincode(text.replace(/\D/g, '').slice(0, 6))}
            placeholder="e.g. 560038"
            keyboardType="number-pad"
            maxLength={6}
            clearable
          />
        </View>

        <Text className="mb-2 mt-4 text-[13px] font-semibold text-[#52525B]">
          Location type (used for delivery)
        </Text>
        <View className="mb-5 flex-row flex-wrap gap-2">
          {LOCATION_TYPE_CHIPS.map((chip) => {
            const active = address.locationType === chip.type;
            return (
              <TouchableOpacity
                key={chip.type}
                onPress={() => setLocationType(chip.type)}
                activeOpacity={0.75}
                className={`flex-row items-center rounded-full border px-3.5 py-2 ${
                  active ? 'border-[#009DE0] bg-[#E8F7FD]' : 'border-[#E4E4E7] bg-[#FAFAFA]'
                }`}>
                {chip.icon(active)}
                <Text
                  className={`ml-1.5 text-[13px] font-semibold ${
                    active ? 'text-[#0B5E82]' : 'text-[#3F3F46]'
                  }`}>
                  {chip.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <OnboardingButton title="Save address" disabled={!isValid} onPress={handleSave} />
      </SafeAreaView>
    </View>
  );
}

interface ProfileSheetModalProps {
  visible: boolean;
  onClose: () => void;
}

export function ProfileSheetModal({ visible, onClose }: ProfileSheetModalProps) {
  const firstName = useOnboardingStore((s) => s.firstName);
  const lastName = useOnboardingStore((s) => s.lastName);
  const email = useOnboardingStore((s) => s.email);
  const phoneNumber = useOnboardingStore((s) => s.phoneNumber);
  const address = useOnboardingStore((s) => s.address);
  const resetOnboarding = useOnboardingStore((s) => s.resetOnboarding);

  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Guest User';

  const handleRestart = () => {
    onClose();
    resetOnboarding();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end bg-black/40">
        <Pressable className="flex-1" onPress={onClose} />
        <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-[20px] font-bold text-[#202125]">Account</Text>
            <TouchableOpacity
              onPress={onClose}
              className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
              <X size={18} color="#202125" strokeWidth={2.2} />
            </TouchableOpacity>
          </View>

          <View className="mb-5 gap-3 rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] p-4">
            <View className="flex-row items-center">
              <UserCheck size={18} color="#009DE0" strokeWidth={2.2} />
              <View className="ml-3">
                <Text className="text-[16px] font-bold text-[#202125]">{fullName}</Text>
                <Text className="text-[13px] text-[#71717A]">{email || 'Guest browsing mode'}</Text>
              </View>
            </View>

            <View className="h-[1px] bg-[#E4E4E7]" />

            <View className="flex-row items-center">
              <Phone size={16} color="#009DE0" strokeWidth={2} />
              <Text className="ml-3 text-[14px] font-medium text-[#3F3F46]">
                {formatIndianPhoneDisplay(phoneNumber)}
              </Text>
            </View>

            <View className="flex-row items-start">
              <MapPin size={16} color="#009DE0" strokeWidth={2} />
              <Text className="ml-3 flex-1 text-[14px] font-medium text-[#3F3F46]">
                {address.street
                  ? `${address.street}${address.pincode ? ` - ${address.pincode}` : ''}`
                  : 'No delivery address added'}
              </Text>
            </View>
          </View>

          <OnboardingButton
            title="Restart Onboarding Flow"
            variant="soft"
            leftIcon={<RotateCcw size={17} color="#202125" strokeWidth={2.2} />}
            onPress={handleRestart}
          />
        </SafeAreaView>
      </View>
    </Modal>
  );
}

interface QuickActionModalProps {
  action: QuickActionKind;
  onClose: () => void;
}

function RxSourceTapCard({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    scale.value = withSpring(pressed ? 0.93 : 1, {
      damping: pressed ? 14 : 12,
      stiffness: pressed ? 320 : 260,
    });
  }, [pressed, scale]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animStyle} className="flex-1">
      <Pressable
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        className={`items-center rounded-2xl border py-4 ${
          pressed ? 'border-[#009DE0] bg-[#EBF7FE]' : 'border-[#E4E4E7] bg-[#FAFAFA]'
        }`}>
        {icon}
        <Text className="mt-1.5 text-[13px] font-semibold text-[#202125]">{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function QuickActionModal({ action, onClose }: QuickActionModalProps) {
  const prescriptionUri = useCartStore((s) => s.prescriptionUri);
  const setPrescriptionUri = useCartStore((s) => s.setPrescriptionUri);

  const pickingRef = useRef(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const handleClose = () => {
    setPermissionError(null);
    onClose();
  };

  const handlePickFromCamera = async () => {
    if (pickingRef.current) return;
    setPermissionError(null);
    pickingRef.current = true;
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setPermissionError('Camera permission is required to capture your prescription.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.85,
      });
      if (!result.canceled && result.assets[0]?.uri) {
        setPrescriptionUri(result.assets[0].uri);
      }
    } catch {
      setPermissionError('Unable to open camera on this device. Try selecting from Gallery.');
    } finally {
      pickingRef.current = false;
    }
  };

  const handlePickFromGallery = async () => {
    if (pickingRef.current) return;
    setPermissionError(null);
    pickingRef.current = true;
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setPermissionError('Photo library permission is required to choose a prescription image.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.85,
      });
      if (!result.canceled && result.assets[0]?.uri) {
        setPrescriptionUri(result.assets[0].uri);
      }
    } catch {
      setPermissionError('Unable to open gallery. Please check app permissions.');
    } finally {
      pickingRef.current = false;
    }
  };

  const configMap: Record<
    Exclude<QuickActionKind, null>,
    { title: string; subtitle: string; icon: React.ReactNode; bg: string }
  > = {
    prescription: {
      title: 'Upload Prescription',
      subtitle:
        'Share a clear photo of your doctor prescription. Our licensed pharmacist will prepare your medicine cart.',
      icon: <FileText size={26} color="#DB2777" strokeWidth={2} />,
      bg: '#FCEFF4',
    },
    packages: {
      title: 'Labs & Diagnostics',
      subtitle: 'At-home blood & full-body lab tests with digital reports within 24 hours.',
      icon: <AnimatedHumanLabsLogo size={26} />,
      bg: '#F7ECFC',
    },
    call: {
      title: 'Order via Call',
      subtitle:
        'Speak directly with a PharmacyWala care desk pharmacist to place or verify your order.',
      icon: <PhoneCall size={26} color="#0284C7" strokeWidth={2} />,
      bg: '#EDF6FF',
    },
    whatsapp: {
      title: 'Order via WhatsApp',
      subtitle:
        'Send your medicine list or prescription photo directly on WhatsApp for quick doorstep delivery.',
      icon: <MessageCircle size={26} color="#16A34A" strokeWidth={2} />,
      bg: '#EAF9EE',
    },
  };

  const current = action ? configMap[action] : null;

  return (
    <Modal visible={action !== null} transparent animationType="slide" onRequestClose={handleClose}>
      <View className="flex-1 justify-end bg-black/40">
        <Pressable className="flex-1" onPress={handleClose} />
        <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
          {current ? (
            <>
              <View className="mb-4 flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <View
                    style={{ backgroundColor: current.bg }}
                    className="mr-3 h-11 w-11 items-center justify-center rounded-2xl">
                    {current.icon}
                  </View>
                  <Text className="text-[20px] font-bold text-[#202125]">{current.title}</Text>
                </View>
                <TouchableOpacity
                  onPress={handleClose}
                  className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
                  <X size={18} color="#202125" strokeWidth={2.2} />
                </TouchableOpacity>
              </View>

              <Text className="mb-5 text-[14px] leading-[21px] text-[#52525B]">
                {current.subtitle}
              </Text>

              {action === 'prescription' ? (
                <View className="mb-5">
                  {permissionError ? (
                    <View className="mb-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-3.5">
                      <Text className="text-[13px] font-medium text-[#B91C1C]">
                        {permissionError}
                      </Text>
                      <TouchableOpacity
                        onPress={() => Linking.openSettings()}
                        className="mt-1.5 self-start">
                        <Text className="text-[12.5px] font-bold text-[#991B1B] underline">
                          Open Settings
                        </Text>
                      </TouchableOpacity>
                    </View>
                  ) : null}

                  {prescriptionUri ? (
                    <View className="overflow-hidden rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4]">
                      <Image
                        source={{ uri: prescriptionUri }}
                        className="h-44 w-full bg-[#E4E4E7]"
                        resizeMode="cover"
                      />
                      <View className="flex-row items-center justify-between p-3">
                        <View className="mr-2 flex-1 flex-row items-center">
                          <CheckCircle2 size={18} color="#16A34A" strokeWidth={2.2} />
                          <Text className="ml-2 flex-1 text-[13px] font-semibold text-[#166534]">
                            Prescription attached & ready
                          </Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => setPrescriptionUri(null)}
                          hitSlop={8}
                          className="flex-row items-center rounded-xl bg-white px-2.5 py-1.5">
                          <Trash2 size={14} color="#DC2626" strokeWidth={2.2} />
                          <Text className="ml-1 text-[12px] font-bold text-[#DC2626]">Remove</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ) : (
                    <View className="flex-row gap-3">
                      <RxSourceTapCard
                        label="Camera"
                        icon={<Camera size={22} color="#202125" strokeWidth={1.9} />}
                        onPress={handlePickFromCamera}
                      />
                      <RxSourceTapCard
                        label="Gallery"
                        icon={<ImageIcon size={22} color="#202125" strokeWidth={1.9} />}
                        onPress={handlePickFromGallery}
                      />
                    </View>
                  )}
                </View>
              ) : null}

              <OnboardingButton title="Done" variant="sky" onPress={handleClose} />
            </>
          ) : null}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

interface CartSheetModalProps {
  visible: boolean;
  onClose: () => void;
}

export function CartSheetModal({ visible, onClose }: CartSheetModalProps) {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const decrementItem = useCartStore((s) => s.decrementItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const address = useOnboardingStore((s) => s.address);
  const setLocationType = useOnboardingStore((s) => s.setLocationType);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const entries = Object.values(items);
  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const totalMrp = entries.reduce((sum, entry) => sum + entry.product.mrp * entry.quantity, 0);
  const savings = Math.max(0, totalMrp - subtotal);
  const freeDeliveryThreshold = 499;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={handleClose}>
      <View className="flex-1 justify-end bg-black/40">
        <Pressable className="flex-1" onPress={handleClose} />
        <SafeAreaView
          edges={['bottom']}
          className="max-h-[82%] rounded-t-3xl bg-white px-5 pb-4 pt-5">
          <View className="mb-4 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <ShoppingBag size={20} color="#202125" strokeWidth={2.2} />
              <Text className="ml-2 text-[20px] font-bold text-[#202125]">Your Medicine Cart</Text>
            </View>
            <TouchableOpacity
              onPress={handleClose}
              className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
              <X size={18} color="#202125" strokeWidth={2.2} />
            </TouchableOpacity>
          </View>

          {orderPlaced ? (
            <View className="items-center py-6">
              <View className="mb-3 h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7]">
                <CheckCircle2 size={30} color="#16A34A" strokeWidth={2.2} />
              </View>
              <Text className="text-[20px] font-extrabold text-[#202125]">
                Order Confirmed (Preview)
              </Text>
              <Text className="mt-1.5 text-center text-[14px] text-[#52525B]">
                Delivering to {address.street || 'your saved address'}
                {address.locationType ? ` (${address.locationType})` : ''}.
              </Text>
              <View className="mt-6 w-full">
                <OnboardingButton title="Continue browsing" variant="sky" onPress={handleClose} />
              </View>
            </View>
          ) : entries.length === 0 ? (
            <View className="items-center py-8">
              <Text className="text-[16px] font-semibold text-[#52525B]">Your cart is empty</Text>
              <Text className="mt-1 text-[13px] text-[#71717A]">
                Add medicines from the catalog to place an order.
              </Text>
              <View className="mt-5 w-full">
                <OnboardingButton title="Browse medicines" variant="soft" onPress={handleClose} />
              </View>
            </View>
          ) : (
            <>
              <View
                className={`mb-3 flex-row items-center rounded-2xl px-3.5 py-2.5 ${
                  remainingForFreeDelivery === 0 ? 'bg-[#ECFDF3]' : 'bg-[#E8F7FD]'
                }`}>
                <Truck
                  size={16}
                  color={remainingForFreeDelivery === 0 ? '#15803D' : '#0B5E82'}
                  strokeWidth={2.2}
                />
                <Text
                  className={`ml-2 flex-1 text-[12.5px] font-semibold ${
                    remainingForFreeDelivery === 0 ? 'text-[#166534]' : 'text-[#0B5E82]'
                  }`}>
                  {remainingForFreeDelivery === 0
                    ? 'Free delivery unlocked on your order (₹499+)'
                    : `Add ₹${remainingForFreeDelivery} more for FREE delivery above ₹499`}
                </Text>
              </View>

              <ScrollView showsVerticalScrollIndicator={false} className="max-h-72">
                <View className="gap-3 pb-3">
                  {entries.map(({ product, quantity }) => (
                    <View
                      key={product.id}
                      className="flex-row items-center justify-between rounded-2xl border border-[#E4E4E7] p-3.5">
                      <View className="mr-3 flex-1">
                        <Text className="text-[15px] font-bold text-[#202125]">{product.name}</Text>
                        <Text className="text-[12px] text-[#71717A]">{product.packSize}</Text>
                        <Text className="mt-1 text-[14px] font-bold text-[#202125]">
                          ₹{product.price * quantity}
                        </Text>
                      </View>

                      <View className="flex-row items-center rounded-xl bg-[#E8F7FD] px-1.5 py-1">
                        <TouchableOpacity
                          onPress={() => decrementItem(product.id)}
                          className="h-7 w-7 items-center justify-center">
                          <Minus size={15} color="#0B5E82" strokeWidth={2.4} />
                        </TouchableOpacity>
                        <Text className="mx-2.5 text-[14px] font-bold text-[#0B5E82]">
                          {quantity}
                        </Text>
                        <TouchableOpacity
                          onPress={() => addItem(product)}
                          className="h-7 w-7 items-center justify-center">
                          <Plus size={15} color="#0B5E82" strokeWidth={2.4} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </View>

                <Text className="mb-2 mt-2 text-[13px] font-semibold text-[#52525B]">
                  Where are we delivering?
                </Text>
                <View className="mb-3 flex-row flex-wrap gap-2">
                  {LOCATION_TYPE_CHIPS.map((chip) => {
                    const active = address.locationType === chip.type;
                    return (
                      <TouchableOpacity
                        key={chip.type}
                        onPress={() => setLocationType(chip.type)}
                        activeOpacity={0.75}
                        className={`flex-row items-center rounded-full border px-3 py-1.5 ${
                          active ? 'border-[#009DE0] bg-[#E8F7FD]' : 'border-[#E4E4E7] bg-[#FAFAFA]'
                        }`}>
                        {chip.icon(active)}
                        <Text
                          className={`ml-1.5 text-[12px] font-semibold ${
                            active ? 'text-[#0B5E82]' : 'text-[#3F3F46]'
                          }`}>
                          {chip.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </ScrollView>

              <View className="mt-2 border-t border-[#F1F1F3] pt-3">
                <View className="mb-3 flex-row items-center justify-between">
                  <View>
                    <Text className="text-[13px] text-[#71717A]">Total payable</Text>
                    <Text className="text-[20px] font-extrabold text-[#202125]">₹{subtotal}</Text>
                  </View>
                  {savings > 0 ? (
                    <View className="rounded-full bg-[#DCFCE7] px-3 py-1">
                      <Text className="text-[12px] font-bold text-[#15803D]">
                        Saving ₹{savings}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <OnboardingButton title="Place Order" variant="sky" onPress={handleCheckout} />
              </View>
            </>
          )}
        </SafeAreaView>
      </View>
    </Modal>
  );
}
