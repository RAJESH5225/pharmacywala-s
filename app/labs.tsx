import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Activity,
  ArrowLeft,
  Baby,
  Bone,
  ChevronDown,
  ChevronUp,
  Droplets,
  FlaskConical,
  Heart,
  HeartPulse,
  MapPin,
  Minus,
  Percent,
  Pill,
  Plus,
  Receipt,
  Search,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Thermometer,
  User,
  Users,
  X,
} from 'lucide-react-native';

import { AnimatedHumanLabsLogo } from '@/components/home/AnimatedHumanLabsLogo';
import { FloatingCartBar } from '@/components/home/FloatingCartBar';
import {
  AddressSheetModal,
  ProfileSheetModal,
  QuickActionKind,
  QuickActionModal,
} from '@/components/home/HomeModals';
import { AnimatedLabBanner, CallToBookButton } from '@/components/labs/AnimatedLabBanner';
import {
  LAB_CATEGORIES,
  LAB_PRICE_ROWS,
  LabCategoryId,
  LabPackage,
  TOP_BOOKED_TESTS,
} from '@/constants/labs';
import { useCartStore } from '@/store/cartStore';
import { useOnboardingStore } from '@/store/onboardingStore';

function renderLabCategoryIcon(id: LabCategoryId, color: string) {
  switch (id) {
    case 'full-body':
      return <AnimatedHumanLabsLogo size={26} />;
    case 'diabetes':
      return <Droplets size={23} color={color} strokeWidth={1.9} />;
    case 'heart':
      return <HeartPulse size={23} color={color} strokeWidth={1.9} />;
    case 'blood-studies':
      return <FlaskConical size={23} color={color} strokeWidth={1.9} />;
    case 'vitamin':
      return <Pill size={23} color={color} strokeWidth={1.9} />;
    case 'thyroid':
      return <Activity size={23} color={color} strokeWidth={1.9} />;
    case 'kidney':
      return <Droplets size={23} color={color} strokeWidth={1.9} />;
    case 'liver':
      return <ShieldAlert size={23} color={color} strokeWidth={1.9} />;
    case 'womens-health':
      return <Heart size={23} color={color} strokeWidth={1.9} />;
    case 'senior-citizen':
      return <Users size={23} color={color} strokeWidth={1.9} />;
    case 'tax-saver':
      return <Receipt size={23} color={color} strokeWidth={1.9} />;
    case 'fever':
      return <Thermometer size={23} color={color} strokeWidth={1.9} />;
    case 'hormone':
      return <Sparkles size={23} color={color} strokeWidth={1.9} />;
    case 'hairfall':
      return <FlaskConical size={23} color={color} strokeWidth={1.9} />;
    case 'dengue':
      return <Thermometer size={23} color={color} strokeWidth={1.9} />;
    case 'bone-joint':
      return <Bone size={23} color={color} strokeWidth={1.9} />;
    case 'allergy':
      return <ShieldAlert size={23} color={color} strokeWidth={1.9} />;
    case 'sexual-wellness':
      return <Baby size={23} color={color} strokeWidth={1.9} />;
  }
}

export default function LabsScreen() {
  const router = useRouter();
  const address = useOnboardingStore((s) => s.address);

  const cartItems = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const decrementItem = useCartStore((s) => s.decrementItem);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<LabCategoryId | null>(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllPrices, setShowAllPrices] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [quickAction, setQuickAction] = useState<QuickActionKind>(null);

  const cartEntries = Object.values(cartItems);
  const totalCartItems = cartEntries.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalCartPrice = cartEntries.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );

  const visibleCategories = showAllCategories ? LAB_CATEGORIES : LAB_CATEGORIES.slice(0, 8);

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOP_BOOKED_TESTS.filter((pkg) => {
      const matchCat = selectedCategory ? pkg.categoryId === selectedCategory : true;
      const matchSearch = q
        ? pkg.name.toLowerCase().includes(q) || pkg.testsCountLabel.toLowerCase().includes(q)
        : true;
      return matchCat && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  const filteredPriceRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LAB_PRICE_ROWS.filter((row) => {
      const matchCat = selectedCategory ? row.categoryId === selectedCategory : true;
      const matchSearch = q ? row.name.toLowerCase().includes(q) : true;
      return matchCat && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  const displayedPriceRows = showAllPrices ? filteredPriceRows : filteredPriceRows.slice(0, 5);

  const sampleLocationText = address.street
    ? address.street
    : address.pincode
      ? `Pincode ${address.pincode}`
      : 'Set sample pickup address';

  const handleToggleCategory = (id: LabCategoryId) => {
    setSelectedCategory((prev) => (prev === id ? null : id));
  };

  const handleAddPackage = (pkg: LabPackage) => {
    addItem({
      id: pkg.id,
      name: pkg.name,
      packSize: pkg.testsCountLabel,
      price: pkg.price,
      mrp: pkg.mrp,
      kind: 'lab',
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 12}>
        {/* Header: Back + Collect sample from + Cart & Profile */}
        <View className="flex-row items-center justify-between px-4 pb-2 pt-2">
          <View className="mr-2.5 min-w-0 flex-1 flex-row items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              className="mr-2.5 h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F4F0]">
              <ArrowLeft size={19} color="#202125" strokeWidth={2.2} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setAddressModalOpen(true)}
              activeOpacity={0.75}
              className="min-w-0 flex-1">
              <Text className="text-[11px] font-medium text-[#71717A]">Collect sample from</Text>
              <View className="flex-row items-center">
                <View className="shrink-0">
                  <MapPin size={12} color="#0B7A75" strokeWidth={2.4} />
                </View>
                <Text
                  className="ml-1 min-w-0 flex-shrink text-[14px] font-bold text-[#202125]"
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {sampleLocationText}
                </Text>
                <View className="ml-1 shrink-0">
                  <ChevronDown size={15} color="#202125" strokeWidth={2.2} />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <View className="shrink-0 flex-row items-center gap-2">
            <TouchableOpacity
              onPress={() => router.push('/checkout')}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Open cart"
              className="relative h-10 w-10 items-center justify-center rounded-full bg-[#F5F4F0]">
              <ShoppingBag size={19} color="#202125" strokeWidth={2.1} />
              {totalCartItems > 0 ? (
                <View className="absolute -right-0.5 -top-0.5 h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0B7A75] px-1">
                  <Text className="text-[10px] font-bold text-white">{totalCartItems}</Text>
                </View>
              ) : null}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setProfileModalOpen(true)}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Account"
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F5F4F0]">
              <User size={19} color="#202125" strokeWidth={2.1} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Tests & Packages */}
        <View className="px-4 pb-2 pt-1">
          <View className="h-12 flex-row items-center rounded-2xl border border-[#8FD3CE] bg-white px-3.5">
            <Search size={18} color="#202125" strokeWidth={2.2} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search tests & packages"
              placeholderTextColor="#71717A"
              className="ml-2.5 flex-1 p-0 text-[15px] font-medium text-[#202125]"
            />
            {searchQuery.length > 0 ? (
              <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                <X size={16} color="#71717A" strokeWidth={2.2} />
              </Pressable>
            ) : null}
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerClassName="pb-36"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Animated Hero Lab Banner */}
          <AnimatedLabBanner onPressFullBody={() => handleToggleCategory('full-body')} />

          {/* Doctor Created Health Checks */}
          <View className="mt-6 px-4">
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="flex-1 text-[18px] font-extrabold tracking-tight text-[#202125]">
                Doctor Created Health Checks ({LAB_CATEGORIES.length})
              </Text>
              <TouchableOpacity
                onPress={() => setShowAllCategories((prev) => !prev)}
                activeOpacity={0.7}>
                <Text className="text-[13px] font-bold text-[#0B7A75]">
                  {showAllCategories ? 'Show Less' : 'View All'}
                </Text>
              </TouchableOpacity>
            </View>

            {selectedCategory ? (
              <TouchableOpacity
                onPress={() => setSelectedCategory(null)}
                activeOpacity={0.7}
                className="mb-3 self-start rounded-full bg-[#E7F6F5] px-3 py-1">
                <Text className="text-[12px] font-bold text-[#0B7A75]">Clear filter ×</Text>
              </TouchableOpacity>
            ) : null}

            <View className="flex-row flex-wrap justify-between gap-y-2.5">
              {visibleCategories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => handleToggleCategory(cat.id)}
                    activeOpacity={0.78}
                    style={{ width: '23.4%' }}
                    className={`items-center rounded-2xl border px-1.5 py-2.5 ${
                      isSelected
                        ? 'border-[1.6px] border-[#0B7A75] bg-[#F2FBFA]'
                        : 'border-[#ECECEF] bg-white'
                    }`}>
                    <View
                      style={{ backgroundColor: cat.tintBg }}
                      className="relative mb-1.5 h-11 w-11 items-center justify-center rounded-xl">
                      {renderLabCategoryIcon(cat.id, cat.accentColor)}
                      {cat.hasOfferBadge ? (
                        <View className="absolute -bottom-1 -right-1 h-4 w-4 items-center justify-center rounded-full bg-[#EA580C]">
                          <Percent size={9} color="#FFFFFF" strokeWidth={2.8} />
                        </View>
                      ) : null}
                    </View>
                    <Text
                      className={`text-center text-[11px] leading-[14px] ${
                        isSelected
                          ? 'font-extrabold text-[#0B7A75]'
                          : 'font-semibold text-[#202125]'
                      }`}
                      numberOfLines={2}>
                      {cat.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Top Booked Tests */}
          <View className="mt-7">
            <View className="mb-3 flex-row items-center justify-between px-4">
              <Text className="text-[18px] font-extrabold tracking-tight text-[#202125]">
                Top Booked Tests ({filteredPackages.length})
              </Text>
              {selectedCategory ? (
                <TouchableOpacity onPress={() => setSelectedCategory(null)}>
                  <Text className="text-[13px] font-bold text-[#0B7A75]">View All</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {filteredPackages.length === 0 ? (
              <View className="mx-4 items-center rounded-2xl border border-[#ECECEF] bg-[#FAFAFA] py-6">
                <Text className="text-[14px] font-semibold text-[#52525B]">
                  No packages match this filter
                </Text>
              </View>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
                {filteredPackages.map((pkg) => {
                  const qty = cartItems[pkg.id]?.quantity ?? 0;
                  const discountPct = Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100);

                  return (
                    <View
                      key={pkg.id}
                      style={{ width: 310 }}
                      className="justify-between rounded-2xl border border-[#ECECEF] bg-white p-4">
                      <View className="flex-row items-start">
                        <View
                          style={{ backgroundColor: pkg.tintBg }}
                          className="mr-3.5 h-16 w-16 items-center justify-center rounded-2xl border border-[#F1F1F4]">
                          {renderLabCategoryIcon(pkg.categoryId, pkg.accentColor)}
                        </View>

                        <View className="flex-1">
                          <Text
                            className="text-[15px] font-bold leading-[20px] text-[#202125]"
                            numberOfLines={2}>
                            {pkg.name}
                          </Text>
                          <Text className="mt-1 text-[12.5px] font-medium text-[#71717A]">
                            {pkg.testsCountLabel}
                          </Text>
                          <Text className="mt-0.5 text-[11px] font-semibold text-[#0B7A75]">
                            {pkg.reportTime}
                          </Text>
                        </View>
                      </View>

                      <View className="mt-4 flex-row items-center justify-between">
                        <View className="flex-row items-baseline gap-1.5">
                          <Text className="text-[18px] font-extrabold text-[#202125]">
                            ₹{pkg.price}
                          </Text>
                          <Text className="text-[12px] text-[#9CA3AF] line-through">
                            ₹{pkg.mrp}
                          </Text>
                          <Text className="text-[12px] font-bold text-[#16A34A]">
                            {discountPct}% off
                          </Text>
                        </View>

                        {qty === 0 ? (
                          <TouchableOpacity
                            onPress={() => handleAddPackage(pkg)}
                            activeOpacity={0.82}
                            className="h-9 items-center justify-center rounded-xl bg-[#0B7A75] px-6">
                            <Text className="text-[13px] font-bold text-white">Add</Text>
                          </TouchableOpacity>
                        ) : (
                          <View className="h-9 flex-row items-center rounded-xl bg-[#0B7A75] px-2">
                            <TouchableOpacity
                              onPress={() => decrementItem(pkg.id)}
                              className="h-7 w-7 items-center justify-center">
                              <Minus size={14} color="#FFFFFF" strokeWidth={2.5} />
                            </TouchableOpacity>
                            <Text className="mx-2 text-[13px] font-extrabold text-white">
                              {qty}
                            </Text>
                            <TouchableOpacity
                              onPress={() => handleAddPackage(pkg)}
                              className="h-7 w-7 items-center justify-center">
                              <Plus size={14} color="#FFFFFF" strokeWidth={2.5} />
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    </View>
                  );
                })}
              </ScrollView>
            )}
          </View>

          {/* Lab Test Prices Table */}
          <View className="mt-7 px-4">
            <Text className="mb-3 text-[18px] font-extrabold tracking-tight text-[#202125]">
              Lab Test Prices
            </Text>

            <View className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white">
              <View className="flex-row items-center justify-between border-b border-[#F1F1F3] bg-[#FAFAFA] px-4 py-3">
                <Text className="text-[14px] font-bold text-[#202125]">Lab Test Name</Text>
                <Text className="text-[14px] font-bold text-[#202125]">Test Price</Text>
              </View>

              {displayedPriceRows.length === 0 ? (
                <View className="items-center py-6">
                  <Text className="text-[13px] text-[#71717A]">No matching tests found</Text>
                </View>
              ) : (
                displayedPriceRows.map((row) => {
                  const qty = cartItems[row.id]?.quantity ?? 0;
                  return (
                    <TouchableOpacity
                      key={row.id}
                      activeOpacity={0.75}
                      onPress={() =>
                        addItem({
                          id: row.id,
                          name: row.name,
                          packSize: '1 Lab Test • Home Pickup',
                          price: row.price,
                          mrp: row.mrp,
                          kind: 'lab',
                        })
                      }
                      className="flex-row items-center justify-between border-b border-[#F4F4F5] px-4 py-3.5">
                      <Text
                        className="mr-3 flex-1 text-[14px] font-medium leading-[19px] text-[#0B7A75]"
                        numberOfLines={2}>
                        {row.name}
                      </Text>

                      <View className="flex-row items-center gap-2.5">
                        <Text className="text-[14px] font-bold text-[#202125]">₹{row.price}</Text>
                        <View
                          className={`h-7 min-w-[28px] items-center justify-center rounded-lg px-2 ${
                            qty > 0 ? 'bg-[#0B7A75]' : 'border border-[#0B7A75] bg-[#F2FBFA]'
                          }`}>
                          <Text
                            className={`text-[12px] font-extrabold ${
                              qty > 0 ? 'text-white' : 'text-[#0B7A75]'
                            }`}>
                            {qty > 0 ? `${qty}` : '+'}
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })
              )}

              {filteredPriceRows.length > 5 ? (
                <TouchableOpacity
                  onPress={() => setShowAllPrices((prev) => !prev)}
                  activeOpacity={0.75}
                  className="flex-row items-center justify-start px-4 py-3.5">
                  <Text className="text-[14px] font-bold text-[#0B7A75]">
                    {showAllPrices ? 'Show Less' : 'View More'}
                  </Text>
                  {showAllPrices ? (
                    <ChevronUp
                      size={16}
                      color="#0B7A75"
                      strokeWidth={2.3}
                      style={{ marginLeft: 4 }}
                    />
                  ) : (
                    <ChevronDown
                      size={16}
                      color="#0B7A75"
                      strokeWidth={2.3}
                      style={{ marginLeft: 4 }}
                    />
                  )}
                </TouchableOpacity>
              ) : null}
            </View>
          </View>

          {/* Blood Test at Home Information Card */}
          <View className="mt-6 px-4">
            <View className="rounded-2xl border border-[#ECECEF] bg-[#FAFAFA] p-4">
              <Text className="text-[16px] font-extrabold text-[#202125]">Blood Test at Home</Text>
              <Text className="mt-1.5 text-[13px] leading-[19px] text-[#52525B]">
                PharmacyWala provides fast home blood sample collection with sterile single-use
                kits, NABL-accredited partner labs, and verified digital reports delivered straight
                to your phone.
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Floating Call To Book Pill (1/4 from bottom) */}
        <CallToBookButton onPress={() => setQuickAction('call')} />

        {/* Floating Bottom Cart Summary Bar */}
        <FloatingCartBar
          totalItems={totalCartItems}
          totalPrice={totalCartPrice}
          subtitleSuffix="selected"
          onPress={() => router.push('/checkout')}
        />
      </KeyboardAvoidingView>

      <AddressSheetModal visible={addressModalOpen} onClose={() => setAddressModalOpen(false)} />
      <ProfileSheetModal visible={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
      <QuickActionModal action={quickAction} onClose={() => setQuickAction(null)} />
    </SafeAreaView>
  );
}
