import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ChevronRight,
  FileText,
  FlaskConical,
  Heart,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  PhoneCall,
  ShieldCheck,
  ShoppingBag,
  SquarePen,
  X,
  Zap,
} from 'lucide-react-native';

import { AddressSheetModal, QuickActionKind, QuickActionModal } from '@/components/home/HomeModals';
import { InsetTextInput, OnboardingButton } from '@/components/onboarding/OnboardingPrimitives';
import { useCartStore } from '@/store/cartStore';
import { useOnboardingStore } from '@/store/onboardingStore';

function formatIndianPhone(digits: string): string {
  const clean = digits.replace(/\D/g, '').slice(0, 10);
  if (!clean) return 'Not added';
  if (clean.length <= 5) return `🇮🇳 +91 ${clean}`;
  return `🇮🇳 +91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
}

function getInitials(firstName: string, lastName: string): string {
  const f = firstName.trim().charAt(0).toUpperCase();
  const l = lastName.trim().charAt(0).toUpperCase();
  return f + l || 'PW';
}

interface MenuRowProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle?: string;
  rightBadge?: string;
  onPress: () => void;
  showDivider?: boolean;
}

function AccountMenuRow({
  icon,
  iconBg,
  title,
  subtitle,
  rightBadge,
  onPress,
  showDivider = true,
}: MenuRowProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      className={`flex-row items-center justify-between py-3.5 ${
        showDivider ? 'border-b border-[#F1F1F3]' : ''
      }`}>
      <View className="mr-3 flex-1 flex-row items-center">
        <View
          style={{ backgroundColor: iconBg }}
          className="mr-3 h-10 w-10 items-center justify-center rounded-xl">
          {icon}
        </View>
        <View className="flex-1">
          <Text className="text-[14.5px] font-bold text-[#202125]">{title}</Text>
          {subtitle ? (
            <Text className="mt-0.5 text-[12px] text-[#71717A]" numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      <View className="flex-row items-center gap-2">
        {rightBadge ? (
          <View className="rounded-full bg-[#DAD1FF] px-2.5 py-0.5">
            <Text className="text-[11px] font-extrabold text-[#181920]">{rightBadge}</Text>
          </View>
        ) : null}
        <ChevronRight size={17} color="#71717A" strokeWidth={2.2} />
      </View>
    </TouchableOpacity>
  );
}

function EditProfileModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      {visible ? <EditProfileBody onClose={onClose} /> : null}
    </Modal>
  );
}

function EditProfileBody({ onClose }: { onClose: () => void }) {
  const storedFirst = useOnboardingStore((s) => s.firstName);
  const storedLast = useOnboardingStore((s) => s.lastName);
  const storedPhone = useOnboardingStore((s) => s.phoneNumber);
  const setProfileNames = useOnboardingStore((s) => s.setProfileNames);
  const setPhoneNumber = useOnboardingStore((s) => s.setPhoneNumber);

  const [firstName, setFirstName] = useState(storedFirst);
  const [lastName, setLastName] = useState(storedLast);
  const [phoneDigits, setPhoneDigits] = useState(storedPhone.replace(/\D/g, '').slice(0, 10));

  const formattedPhone =
    phoneDigits.length > 5 ? `${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}` : phoneDigits;

  const isValid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    (phoneDigits.length === 0 || phoneDigits.length === 10);

  const handleSave = () => {
    if (!isValid) return;
    setProfileNames(firstName.trim(), lastName.trim());
    if (phoneDigits.length === 10) {
      setPhoneNumber(phoneDigits);
    }
    onClose();
  };

  return (
    <View className="flex-1 justify-end bg-black/40">
      <Pressable className="flex-1" onPress={onClose} />
      <KeyboardAvoidingView behavior="padding">
        <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-[20px] font-bold text-[#202125]">Edit profile</Text>
            <TouchableOpacity
              onPress={onClose}
              className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
              <X size={18} color="#202125" strokeWidth={2.2} />
            </TouchableOpacity>
          </View>

          <View className="gap-3.5">
            <InsetTextInput
              label="First name"
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name"
              clearable
              autoCapitalize="words"
            />
            <InsetTextInput
              label="Last name"
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name"
              clearable
              autoCapitalize="words"
            />
            <InsetTextInput
              label="Mobile number (+91)"
              value={formattedPhone}
              onChangeText={(text) => setPhoneDigits(text.replace(/\D/g, '').slice(0, 10))}
              placeholder="98765 43210"
              keyboardType="number-pad"
              maxLength={11}
              clearable
            />
          </View>

          <View className="mt-5">
            <OnboardingButton title="Save profile" disabled={!isValid} onPress={handleSave} />
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </View>
  );
}

export default function AccountScreen() {
  const router = useRouter();
  const firstName = useOnboardingStore((s) => s.firstName);
  const lastName = useOnboardingStore((s) => s.lastName);
  const email = useOnboardingStore((s) => s.email);
  const isEmailVerified = useOnboardingStore((s) => s.isEmailVerified);
  const phoneNumber = useOnboardingStore((s) => s.phoneNumber);
  const address = useOnboardingStore((s) => s.address);
  const resetOnboarding = useOnboardingStore((s) => s.resetOnboarding);

  const cartItems = useCartStore((s) => s.items);
  const wishlist = useCartStore((s) => s.wishlist);
  const paymentMethod = useCartStore((s) => s.paymentMethod);
  const moveFromWishlistToCart = useCartStore((s) => s.moveFromWishlistToCart);
  const setPaymentMethod = useCartStore((s) => s.setPaymentMethod);
  const clearCart = useCartStore((s) => s.clearCart);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [wishlistModalOpen, setWishlistModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [ordersModalOpen, setOrdersModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [quickAction, setQuickAction] = useState<QuickActionKind>(null);

  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Guest User';
  const initials = getInitials(firstName, lastName);
  const cartCount = Object.values(cartItems).reduce((sum, entry) => sum + entry.quantity, 0);
  const wishlistEntries = Object.values(wishlist);

  const handleLogout = () => {
    clearCart();
    resetOnboarding();
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F5F6F8]" edges={['top', 'bottom']}>
      {/* Top Header */}
      <View className="flex-row items-center justify-between border-b border-[#ECECEF] bg-white px-4 pb-3 pt-2">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-[#F5F4F0]">
            <ArrowLeft size={19} color="#202125" strokeWidth={2.2} />
          </TouchableOpacity>
          <Text className="text-[20px] font-extrabold tracking-tight text-[#202125]">Account</Text>
        </View>

        <TouchableOpacity
          onPress={() => setEditModalOpen(true)}
          activeOpacity={0.75}
          className="h-9 flex-row items-center rounded-full border border-[#E4E4E7] bg-white px-3.5">
          <SquarePen size={14} color="#181920" strokeWidth={2.2} />
          <Text className="ml-1.5 text-[13px] font-bold text-[#181920]">Edit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-4 pt-4 pb-10"
        showsVerticalScrollIndicator={false}>
        {/* Hero Profile Card */}
        <View className="rounded-3xl border border-[#BFB2FC] bg-[#DAD1FF] p-4">
          <View className="flex-row items-center">
            <View className="mr-3.5 h-16 w-16 items-center justify-center rounded-full bg-[#181920]">
              <Text className="text-[20px] font-extrabold text-white">{initials}</Text>
            </View>

            <View className="flex-1">
              <Text className="text-[20px] font-extrabold text-[#181920]" numberOfLines={1}>
                {fullName}
              </Text>

              <View className="mt-1 flex-row items-center">
                <Mail size={13} color="#181920" strokeWidth={2.1} />
                <Text
                  className="ml-1.5 flex-shrink text-[13px] font-semibold text-[#181920]/80"
                  numberOfLines={1}>
                  {email || 'Guest browsing mode'}
                </Text>
                {isEmailVerified ? (
                  <View className="ml-1.5 rounded-full bg-white px-2 py-0.5">
                    <Text className="text-[10px] font-extrabold text-[#181920]">Verified</Text>
                  </View>
                ) : null}
              </View>

              <View className="mt-1 flex-row items-center">
                <Phone size={13} color="#181920" strokeWidth={2.1} />
                <Text className="ml-1.5 text-[13px] font-semibold text-[#181920]/80">
                  {formatIndianPhone(phoneNumber)}
                </Text>
              </View>
            </View>
          </View>

          {/* Quick Stats Row */}
          <View className="mt-4 flex-row gap-2.5">
            <TouchableOpacity
              onPress={() => router.push('/checkout')}
              activeOpacity={0.8}
              className="flex-1 items-center rounded-2xl bg-white/85 py-2.5">
              <ShoppingBag size={16} color="#181920" strokeWidth={2.1} />
              <Text className="mt-1 text-[14px] font-extrabold text-[#181920]">{cartCount}</Text>
              <Text className="text-[11px] font-medium text-[#52525B]">In Cart</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setWishlistModalOpen(true)}
              activeOpacity={0.8}
              className="flex-1 items-center rounded-2xl bg-white/85 py-2.5">
              <Heart size={16} color="#181920" strokeWidth={2.1} />
              <Text className="mt-1 text-[14px] font-extrabold text-[#181920]">
                {wishlistEntries.length}
              </Text>
              <Text className="text-[11px] font-medium text-[#52525B]">Wishlist</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push('/labs')}
              activeOpacity={0.8}
              className="flex-1 items-center rounded-2xl bg-white/85 py-2.5">
              <FlaskConical size={16} color="#181920" strokeWidth={2.1} />
              <Text className="mt-1 text-[14px] font-extrabold text-[#181920]">Labs</Text>
              <Text className="text-[11px] font-medium text-[#52525B]">Book Tests</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Saved Delivery Address */}
        <View className="mt-4 rounded-2xl border border-[#ECECEF] bg-white p-4">
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-[14px] font-extrabold text-[#202125]">
              Saved Delivery Address
            </Text>
            <TouchableOpacity onPress={() => setAddressModalOpen(true)} activeOpacity={0.7}>
              <Text className="text-[13px] font-bold text-[#009DE0]">Change</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row items-start">
            <View className="mr-3 mt-0.5 h-9 w-9 items-center justify-center rounded-xl bg-[#E8F7FD]">
              <MapPin size={17} color="#009DE0" strokeWidth={2.2} />
            </View>
            <View className="flex-1">
              <Text className="text-[14px] font-semibold leading-[20px] text-[#202125]">
                {address.street || 'No delivery address added yet'}
              </Text>
              <Text className="mt-0.5 text-[12.5px] text-[#71717A]">
                {address.pincode ? `Pincode ${address.pincode}` : 'Tap Change to add pincode'}
                {address.locationType ? ` • ${address.locationType}` : ''}
              </Text>
            </View>
          </View>
        </View>

        {/* Orders & Care */}
        <Text className="mb-2 mt-5 px-1 text-[13px] font-bold uppercase tracking-wider text-[#71717A]">
          Orders & Care
        </Text>
        <View className="rounded-2xl border border-[#ECECEF] bg-white px-4">
          <AccountMenuRow
            icon={<Package size={19} color="#0284C7" strokeWidth={2.1} />}
            iconBg="#E8F7FD"
            title="My Medicine Orders"
            subtitle="Track active deliveries & order history"
            onPress={() => setOrdersModalOpen(true)}
          />
          <AccountMenuRow
            icon={<FlaskConical size={19} color="#0B7A75" strokeWidth={2.1} />}
            iconBg="#E7F6F5"
            title="Lab Tests & Health Checks"
            subtitle="Home sample collection & reports"
            onPress={() => router.push('/labs')}
          />
          <AccountMenuRow
            icon={<FileText size={19} color="#DB2777" strokeWidth={2.1} />}
            iconBg="#FCEFF4"
            title="Saved Prescriptions"
            subtitle="Upload or manage doctor Rx"
            onPress={() => setQuickAction('prescription')}
            showDivider={false}
          />
        </View>

        {/* Saved & Payments */}
        <Text className="mb-2 mt-5 px-1 text-[13px] font-bold uppercase tracking-wider text-[#71717A]">
          Saved & Payments
        </Text>
        <View className="rounded-2xl border border-[#ECECEF] bg-white px-4">
          <AccountMenuRow
            icon={<Heart size={19} color="#E11D48" strokeWidth={2.1} />}
            iconBg="#FDEEF2"
            title="Saved Wishlist"
            subtitle="Medicines & lab tests saved for later"
            rightBadge={wishlistEntries.length > 0 ? `${wishlistEntries.length}` : undefined}
            onPress={() => setWishlistModalOpen(true)}
          />
          <AccountMenuRow
            icon={<Zap size={19} color="#181920" strokeWidth={2.1} />}
            iconBg="#F4F4F5"
            title="Payment Preferences"
            subtitle={
              paymentMethod === 'razorpay'
                ? 'Razorpay (UPI, Cards & Netbanking)'
                : 'Cash on Delivery'
            }
            onPress={() => setPaymentModalOpen(true)}
            showDivider={false}
          />
        </View>

        {/* Support & Info */}
        <Text className="mb-2 mt-5 px-1 text-[13px] font-bold uppercase tracking-wider text-[#71717A]">
          Support & Privacy
        </Text>
        <View className="rounded-2xl border border-[#ECECEF] bg-white px-4">
          <AccountMenuRow
            icon={<PhoneCall size={19} color="#EA580C" strokeWidth={2.1} />}
            iconBg="#FFF4E8"
            title="24×7 Pharmacist Support"
            subtitle="Call our care desk for medicine help"
            onPress={() => setQuickAction('call')}
          />
          <AccountMenuRow
            icon={<ShieldCheck size={19} color="#16A34A" strokeWidth={2.1} />}
            iconBg="#ECFDF3"
            title="Privacy & Data Protection"
            subtitle="How PharmacyWala secures your health data"
            onPress={() => setPrivacyModalOpen(true)}
            showDivider={false}
          />
        </View>

        {/* Sign Out / Restart Onboarding */}
        <TouchableOpacity
          onPress={handleLogout}
          activeOpacity={0.85}
          className="mt-6 h-14 flex-row items-center justify-center rounded-2xl bg-[#181920]">
          <LogOut size={18} color="#FFFFFF" strokeWidth={2.2} />
          <Text className="ml-2 text-[15px] font-extrabold text-white">
            Log Out / Restart Onboarding
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modals */}
      <EditProfileModal visible={editModalOpen} onClose={() => setEditModalOpen(false)} />
      <AddressSheetModal visible={addressModalOpen} onClose={() => setAddressModalOpen(false)} />
      <QuickActionModal action={quickAction} onClose={() => setQuickAction(null)} />

      {/* Wishlist Sheet */}
      <Modal
        visible={wishlistModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setWishlistModalOpen(false)}>
        <View className="flex-1 justify-end bg-black/40">
          <Pressable className="flex-1" onPress={() => setWishlistModalOpen(false)} />
          <SafeAreaView
            edges={['bottom']}
            className="max-h-[75%] rounded-t-3xl bg-white px-5 pb-4 pt-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-[20px] font-bold text-[#202125]">Saved Wishlist</Text>
              <TouchableOpacity
                onPress={() => setWishlistModalOpen(false)}
                className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
                <X size={18} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>

            {wishlistEntries.length === 0 ? (
              <View className="items-center py-8">
                <Heart size={32} color="#D4D4D8" strokeWidth={1.9} />
                <Text className="mt-2 text-[15px] font-semibold text-[#52525B]">
                  No saved items yet
                </Text>
                <Text className="mt-1 text-center text-[13px] text-[#71717A]">
                  Save medicines or lab packages from Checkout to reorder later.
                </Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false} className="mb-4 max-h-72">
                {wishlistEntries.map((item) => (
                  <View
                    key={item.id}
                    className="flex-row items-center justify-between border-b border-[#F4F4F5] py-3">
                    <View className="mr-3 flex-1">
                      <Text className="text-[14.5px] font-bold text-[#202125]">{item.name}</Text>
                      <Text className="text-[12px] text-[#71717A]">
                        {item.packSize} • ₹{item.price}
                      </Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => moveFromWishlistToCart(item.id)}
                      className="rounded-xl border border-[#BFB2FC] bg-[#DAD1FF] px-3 py-1.5">
                      <Text className="text-[12px] font-extrabold text-[#181920]">
                        Move to cart
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>
            )}

            <OnboardingButton
              title="Done"
              variant="soft"
              onPress={() => setWishlistModalOpen(false)}
            />
          </SafeAreaView>
        </View>
      </Modal>

      {/* Payment Preferences Sheet */}
      <Modal
        visible={paymentModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPaymentModalOpen(false)}>
        <View className="flex-1 justify-end bg-black/40">
          <Pressable className="flex-1" onPress={() => setPaymentModalOpen(false)} />
          <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-[20px] font-bold text-[#202125]">Default payment method</Text>
              <TouchableOpacity
                onPress={() => setPaymentModalOpen(false)}
                className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
                <X size={18} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>

            <View className="gap-3">
              <TouchableOpacity
                onPress={() => {
                  setPaymentMethod('razorpay');
                  setPaymentModalOpen(false);
                }}
                activeOpacity={0.8}
                className={`flex-row items-center justify-between rounded-2xl border p-4 ${
                  paymentMethod === 'razorpay'
                    ? 'border-[1.8px] border-[#009DE0] bg-[#F0F9FF]'
                    : 'border-[#E4E4E7] bg-white'
                }`}>
                <View className="flex-1 flex-row items-center">
                  <View className="mr-3 h-11 w-11 items-center justify-center rounded-xl bg-[#072654]">
                    <Zap size={20} color="#3395FF" fill="#3395FF" />
                  </View>
                  <View className="flex-1">
                    <Text className="text-[16px] font-extrabold text-[#202125]">Razorpay</Text>
                    <Text className="text-[12.5px] text-[#52525B]">
                      UPI, Cards, Netbanking & Wallets
                    </Text>
                  </View>
                </View>
                {paymentMethod === 'razorpay' ? (
                  <CheckCircle2 size={20} color="#009DE0" strokeWidth={2.3} />
                ) : null}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setPaymentMethod('cod');
                  setPaymentModalOpen(false);
                }}
                activeOpacity={0.8}
                className={`flex-row items-center justify-between rounded-2xl border p-4 ${
                  paymentMethod === 'cod'
                    ? 'border-[1.8px] border-[#181920] bg-[#DAD1FF]/45'
                    : 'border-[#E4E4E7] bg-white'
                }`}>
                <View className="flex-1 flex-row items-center">
                  <View className="mr-3 h-11 w-11 items-center justify-center rounded-xl bg-[#DAD1FF]">
                    <Banknote size={20} color="#181920" strokeWidth={2.2} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-[16px] font-extrabold text-[#202125]">
                      Cash on Delivery
                    </Text>
                    <Text className="text-[12.5px] text-[#52525B]">
                      Pay cash or UPI QR at your doorstep
                    </Text>
                  </View>
                </View>
                {paymentMethod === 'cod' ? (
                  <CheckCircle2 size={20} color="#181920" strokeWidth={2.3} />
                ) : null}
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        </View>
      </Modal>

      {/* Orders Preview Modal */}
      <Modal
        visible={ordersModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setOrdersModalOpen(false)}>
        <View className="flex-1 items-center justify-center bg-black/45 px-5">
          <View className="w-full items-center rounded-3xl bg-white p-6">
            <View className="mb-3 h-14 w-14 items-center justify-center rounded-full bg-[#E8F7FD]">
              <Package size={28} color="#009DE0" strokeWidth={2} />
            </View>
            <Text className="text-[19px] font-extrabold text-[#202125]">No orders yet</Text>
            <Text className="mt-1.5 text-center text-[13.5px] leading-[19px] text-[#52525B]">
              Once you place a medicine or lab test order, live delivery tracking and invoices will
              appear here.
            </Text>
            <View className="mt-5 w-full">
              <OnboardingButton
                title="Browse medicines"
                variant="sky"
                onPress={() => {
                  setOrdersModalOpen(false);
                  router.replace('/(drawer)');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Privacy Modal */}
      <Modal
        visible={privacyModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setPrivacyModalOpen(false)}>
        <View className="flex-1 items-center justify-center bg-black/45 px-5">
          <View className="w-full rounded-3xl bg-white p-6">
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-[19px] font-bold text-[#202125]">Privacy & Security</Text>
              <TouchableOpacity
                onPress={() => setPrivacyModalOpen(false)}
                className="h-8 w-8 items-center justify-center rounded-full bg-[#F5F4F0]">
                <X size={16} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>
            <Text className="text-[14px] leading-[21px] text-[#52525B]">
              Your verified email, phone number, prescriptions, and delivery addresses are used
              strictly to dispense medicines from licensed pharmacies and coordinate doorstep
              deliveries.
            </Text>
            <View className="mt-5">
              <OnboardingButton
                title="Got it"
                variant="sky"
                onPress={() => setPrivacyModalOpen(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
