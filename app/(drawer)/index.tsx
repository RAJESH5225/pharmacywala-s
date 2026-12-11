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
import { useNavigation } from 'expo-router';
import { DrawerNavigationProp } from 'expo-router/drawer';
import {
  Activity,
  Baby,
  ChevronDown,
  Clock,
  Droplets,
  Eye,
  FileText,
  Heart,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  PhoneCall,
  Pill,
  Plus,
  ScanLine,
  Search,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Sun,
  Thermometer,
  Upload,
  User,
  Wind,
  X,
} from 'lucide-react-native';

import {
  AddressSheetModal,
  CartSheetModal,
  ProfileSheetModal,
  QuickActionKind,
  QuickActionModal,
} from '@/components/home/HomeModals';
import {
  PromoBannerCarousel,
  TrustPromiseStrip,
  WellnessShowcaseSection,
} from '@/components/home/HomePromos';
import {
  CARE_CATEGORIES,
  CareCategoryId,
  MEDICINE_PRODUCTS,
  MedicineProduct,
} from '@/constants/catalog';
import { useCartStore } from '@/store/cartStore';
import { useOnboardingStore } from '@/store/onboardingStore';

function renderCategoryIcon(id: CareCategoryId, color: string, size = 26) {
  switch (id) {
    case 'fever-pain':
      return <Thermometer size={size} color={color} strokeWidth={1.9} />;
    case 'cold-cough':
      return <Wind size={size} color={color} strokeWidth={1.9} />;
    case 'heart-bp':
      return <HeartPulse size={size} color={color} strokeWidth={1.9} />;
    case 'diabetes':
      return <Droplets size={size} color={color} strokeWidth={1.9} />;
    case 'gut-care':
      return <Pill size={size} color={color} strokeWidth={1.9} />;
    case 'vitamins':
      return <Sun size={size} color={color} strokeWidth={1.9} />;
    case 'skin-derma':
      return <Sparkles size={size} color={color} strokeWidth={1.9} />;
    case 'first-aid':
      return <ShieldPlus size={size} color={color} strokeWidth={1.9} />;
    case 'womens-care':
      return <Heart size={size} color={color} strokeWidth={1.9} />;
    case 'baby-kids':
      return <Baby size={size} color={color} strokeWidth={1.9} />;
    case 'eye-ear':
      return <Eye size={size} color={color} strokeWidth={1.9} />;
    case 'devices':
      return <Stethoscope size={size} color={color} strokeWidth={1.9} />;
  }
}

export default function HomeScreen() {
  const navigation = useNavigation<DrawerNavigationProp<Record<string, undefined>>>();
  const address = useOnboardingStore((s) => s.address);

  const cartItems = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const decrementItem = useCartStore((s) => s.decrementItem);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CareCategoryId | null>(null);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [cartModalOpen, setCartModalOpen] = useState(false);
  const [activeQuickAction, setActiveQuickAction] = useState<QuickActionKind>(null);

  const cartEntries = Object.values(cartItems);
  const totalCartItems = cartEntries.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cartEntries.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MEDICINE_PRODUCTS.filter((product) => {
      const matchesCat = selectedCategory ? product.categoryId === selectedCategory : true;
      const matchesSearch = q
        ? product.name.toLowerCase().includes(q) || product.packSize.toLowerCase().includes(q)
        : true;
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const activeCategoryLabel = useMemo(() => {
    if (!selectedCategory) return 'Quick Order Medicines';
    const found = CARE_CATEGORIES.find((c) => c.id === selectedCategory);
    return found ? found.title.replace('\n', ' ') : 'Quick Order Medicines';
  }, [selectedCategory]);

  const displayAddress = address.street
    ? address.street
    : address.pincode
      ? `Pincode ${address.pincode}`
      : 'Add delivery address';

  const handleToggleCategory = (id: CareCategoryId) => {
    setSelectedCategory((prev) => (prev === id ? null : id));
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 12}>
        {/* Top Bar: Drawer + Address Selector + Profile & Cart */}
        <View className="flex-row items-center justify-between px-4 pb-2 pt-2">
          <View className="mr-2 flex-1 flex-row items-center">
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Open menu"
              className="mr-2.5 h-10 w-10 items-center justify-center rounded-full bg-[#F5F4F0]">
              <Menu size={19} color="#202125" strokeWidth={2.2} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setAddressModalOpen(true)}
              activeOpacity={0.75}
              accessibilityRole="button"
              className="max-w-[215px] flex-row items-center rounded-full border border-[#E4E4E7] bg-white px-3 py-2">
              <View className="mr-2 h-5 w-5 items-center justify-center rounded-full bg-[#E8F7FD]">
                <MapPin size={12} color="#009DE0" strokeWidth={2.4} />
              </View>
              <Text className="flex-shrink text-[14px] font-bold text-[#202125]" numberOfLines={1}>
                {displayAddress}
              </Text>
              <ChevronDown size={16} color="#52525B" strokeWidth={2.2} style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center gap-2">
            <TouchableOpacity
              onPress={() => setProfileModalOpen(true)}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Account"
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F5F4F0]">
              <User size={19} color="#202125" strokeWidth={2.1} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setCartModalOpen(true)}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityLabel="Open cart"
              className="relative h-10 w-10 items-center justify-center rounded-full bg-[#F5F4F0]">
              <ShoppingBag size={19} color="#202125" strokeWidth={2.1} />
              {totalCartItems > 0 ? (
                <View className="absolute -right-0.5 -top-0.5 h-4 min-w-[16px] items-center justify-center rounded-full bg-[#009DE0] px-1">
                  <Text className="text-[10px] font-bold text-white">{totalCartItems}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerClassName="pb-28"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {/* Hero Heading */}
          <View className="flex-row items-center justify-between px-4 pt-2">
            <Text className="text-[28px] font-extrabold tracking-tight text-[#202125]">
              Health & Wellbeing
            </Text>
            <View className="flex-row items-center rounded-full bg-[#ECFDF3] px-2.5 py-1">
              <Clock size={12} color="#15803D" strokeWidth={2.4} />
              <Text className="ml-1 text-[11px] font-bold text-[#15803D]">25 mins</Text>
            </View>
          </View>

          {/* Search + Upload Prescription Row */}
          <View className="mt-3.5 flex-row items-center gap-2.5 px-4">
            <View className="h-12 flex-1 flex-row items-center rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-3.5">
              <Search size={17} color="#009DE0" strokeWidth={2.3} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search medicines, care..."
                placeholderTextColor="#71717A"
                className="ml-2 flex-1 p-0 text-[14px] font-medium text-[#202125]"
              />
              {searchQuery.length > 0 ? (
                <Pressable onPress={() => setSearchQuery('')} hitSlop={8}>
                  <X size={16} color="#71717A" strokeWidth={2.2} />
                </Pressable>
              ) : null}
            </View>

            <TouchableOpacity
              onPress={() => setActiveQuickAction('prescription')}
              activeOpacity={0.78}
              className="h-12 flex-row items-center rounded-full border border-[#E4E4E7] bg-white pl-1.5 pr-3.5 shadow-sm">
              <View className="mr-2 h-8 w-8 items-center justify-center rounded-full bg-[#FF6347]">
                <Upload size={15} color="#FFFFFF" strokeWidth={2.4} />
              </View>
              <View>
                <Text className="text-[11px] font-medium leading-[13px] text-[#52525B]">
                  Upload
                </Text>
                <Text className="text-[12px] font-extrabold leading-[14px] text-[#202125]">
                  Prescription
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* 4 Pastel Quick-Action Cards */}
          <View className="mt-4 flex-row gap-2.5 px-4">
            <TouchableOpacity
              onPress={() => setActiveQuickAction('packages')}
              activeOpacity={0.78}
              className="flex-1 items-center rounded-2xl bg-[#F7ECFC] px-1.5 py-3">
              <View className="mb-1.5 h-9 w-9 items-center justify-center rounded-xl bg-white/80">
                <ScanLine size={20} color="#9333EA" strokeWidth={2} />
              </View>
              <Text className="text-center text-[11px] font-medium leading-[14px] text-[#52525B]">
                Full body
              </Text>
              <Text className="text-center text-[12px] font-extrabold leading-[15px] text-[#202125]">
                Packages
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveQuickAction('call')}
              activeOpacity={0.78}
              className="flex-1 items-center rounded-2xl bg-[#EDF6FF] px-1.5 py-3">
              <View className="mb-1.5 h-9 w-9 items-center justify-center rounded-xl bg-white/80">
                <PhoneCall size={20} color="#0284C7" strokeWidth={2} />
              </View>
              <Text className="text-center text-[11px] font-medium leading-[14px] text-[#52525B]">
                Book via
              </Text>
              <Text className="text-center text-[12px] font-extrabold leading-[15px] text-[#202125]">
                Call
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveQuickAction('whatsapp')}
              activeOpacity={0.78}
              className="flex-1 items-center rounded-2xl bg-[#EAF9EE] px-1.5 py-3">
              <View className="mb-1.5 h-9 w-9 items-center justify-center rounded-xl bg-white/80">
                <MessageCircle size={20} color="#16A34A" strokeWidth={2} />
              </View>
              <Text className="text-center text-[11px] font-medium leading-[14px] text-[#52525B]">
                Order via
              </Text>
              <Text className="text-center text-[12px] font-extrabold leading-[15px] text-[#202125]">
                WhatsApp
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveQuickAction('prescription')}
              activeOpacity={0.78}
              className="flex-1 items-center rounded-2xl bg-[#FCEFF4] px-1.5 py-3">
              <View className="mb-1.5 h-9 w-9 items-center justify-center rounded-xl bg-white/80">
                <FileText size={20} color="#DB2777" strokeWidth={2} />
              </View>
              <Text className="text-center text-[11px] font-medium leading-[14px] text-[#52525B]">
                Upload
              </Text>
              <Text className="text-center text-[12px] font-extrabold leading-[15px] text-[#202125]">
                Prescription
              </Text>
            </TouchableOpacity>
          </View>

          {/* Swipeable Promo Banners (Up to 45% Off, Best Skin Care, Free Delivery ₹499+) */}
          <PromoBannerCarousel onSelectCategory={(id) => setSelectedCategory(id)} />

          {/* Distinct Medical Catalog: Shop by Care (4-column Grid) */}
          <View className="mt-6 px-4">
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-[19px] font-extrabold tracking-tight text-[#202125]">
                Shop by care
              </Text>
              {selectedCategory ? (
                <TouchableOpacity onPress={() => setSelectedCategory(null)} activeOpacity={0.7}>
                  <Text className="text-[13px] font-bold text-[#009DE0]">Show all</Text>
                </TouchableOpacity>
              ) : (
                <Text className="text-[12px] font-medium text-[#71717A]">12 categories</Text>
              )}
            </View>

            <View className="flex-row flex-wrap justify-between gap-y-3.5">
              {CARE_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() => handleToggleCategory(category.id)}
                    activeOpacity={0.78}
                    style={{ width: '23.2%' }}
                    className="items-center">
                    <View
                      style={{ backgroundColor: category.tileBg }}
                      className={`relative h-[78px] w-full items-center justify-center overflow-hidden rounded-2xl ${
                        isSelected ? 'border-2 border-[#009DE0]' : 'border border-transparent'
                      }`}>
                      <View
                        style={{ backgroundColor: category.iconBg }}
                        className="h-11 w-11 items-center justify-center rounded-xl">
                        {renderCategoryIcon(category.id, category.accentColor, 24)}
                      </View>

                      {category.badge ? (
                        <View
                          style={{ backgroundColor: category.badgeBg ?? '#009DE0' }}
                          className="absolute bottom-0 left-0 right-0 items-center py-0.5">
                          <Text className="text-[9px] font-extrabold tracking-wide text-white">
                            {category.badge}
                          </Text>
                        </View>
                      ) : null}
                    </View>

                    <Text
                      className={`mt-1.5 text-center text-[11.5px] leading-[15px] ${
                        isSelected
                          ? 'font-extrabold text-[#0B5E82]'
                          : 'font-semibold text-[#202125]'
                      }`}>
                      {category.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Interactive Quick Order Medicines Catalog */}
          <View className="mt-7 px-4">
            <View className="mb-3 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Activity size={18} color="#009DE0" strokeWidth={2.3} />
                <Text className="ml-1.5 text-[19px] font-extrabold tracking-tight text-[#202125]">
                  {activeCategoryLabel}
                </Text>
              </View>
              <Text className="text-[12px] font-medium text-[#71717A]">
                {filteredProducts.length} items
              </Text>
            </View>

            {filteredProducts.length === 0 ? (
              <View className="items-center rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] py-8">
                <Text className="text-[15px] font-semibold text-[#52525B]">
                  No matching medicines found
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setSearchQuery('');
                    setSelectedCategory(null);
                  }}
                  className="mt-2">
                  <Text className="text-[13px] font-bold text-[#009DE0]">Reset filters</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="flex-row flex-wrap justify-between gap-y-3">
                {filteredProducts.map((product: MedicineProduct) => {
                  const qty = cartItems[product.id]?.quantity ?? 0;
                  const discountPct = Math.round(
                    ((product.mrp - product.price) / product.mrp) * 100
                  );

                  return (
                    <View
                      key={product.id}
                      style={{ width: '48.5%' }}
                      className="justify-between rounded-2xl border border-[#E4E4E7] bg-white p-3">
                      <View>
                        <View
                          style={{ backgroundColor: product.tintBg }}
                          className="relative mb-2.5 h-24 items-center justify-center rounded-xl">
                          {renderCategoryIcon(product.categoryId, product.accentColor, 34)}

                          {product.requiresRx ? (
                            <View className="absolute left-2 top-2 rounded-md bg-white/95 px-1.5 py-0.5">
                              <Text className="text-[9px] font-extrabold text-[#BE123C]">Rx</Text>
                            </View>
                          ) : null}

                          {discountPct > 0 ? (
                            <View className="absolute right-2 top-2 rounded-md bg-[#DCFCE7] px-1.5 py-0.5">
                              <Text className="text-[9px] font-extrabold text-[#15803D]">
                                {discountPct}% OFF
                              </Text>
                            </View>
                          ) : null}
                        </View>

                        <Text
                          className="text-[14px] font-bold leading-[18px] text-[#202125]"
                          numberOfLines={2}>
                          {product.name}
                        </Text>
                        <Text className="mt-0.5 text-[11.5px] text-[#71717A]" numberOfLines={1}>
                          {product.packSize}
                        </Text>
                      </View>

                      <View className="mt-3 flex-row items-center justify-between">
                        <View>
                          <Text className="text-[15px] font-extrabold text-[#202125]">
                            ₹{product.price}
                          </Text>
                          <Text className="text-[11px] text-[#9CA3AF] line-through">
                            ₹{product.mrp}
                          </Text>
                        </View>

                        {qty === 0 ? (
                          <TouchableOpacity
                            onPress={() => addItem(product)}
                            activeOpacity={0.78}
                            className="h-8 flex-row items-center rounded-xl border border-[#009DE0] bg-[#F2FAFE] px-3">
                            <Plus size={14} color="#0B5E82" strokeWidth={2.5} />
                            <Text className="ml-1 text-[12px] font-extrabold text-[#0B5E82]">
                              Add
                            </Text>
                          </TouchableOpacity>
                        ) : (
                          <View className="h-8 flex-row items-center rounded-xl bg-[#009DE0] px-1.5">
                            <TouchableOpacity
                              onPress={() => decrementItem(product.id)}
                              className="h-6 w-6 items-center justify-center">
                              <Minus size={13} color="#FFFFFF" strokeWidth={2.6} />
                            </TouchableOpacity>
                            <Text className="mx-1.5 text-[12px] font-extrabold text-white">
                              {qty}
                            </Text>
                            <TouchableOpacity
                              onPress={() => addItem(product)}
                              className="h-6 w-6 items-center justify-center">
                              <Plus size={13} color="#FFFFFF" strokeWidth={2.6} />
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    </View>
                  );
                })}
              </View>
            )}
          </View>

          {/* Daily Wellness & Nutrition 2x2 Showcase */}
          <WellnessShowcaseSection onSelectCategory={(id) => setSelectedCategory(id)} />

          {/* PharmacyWala Care Promise Strip */}
          <TrustPromiseStrip />
        </ScrollView>

        {/* Floating Bottom Cart Summary Bar */}
        {totalCartItems > 0 ? (
          <View className="absolute bottom-3 left-4 right-4">
            <TouchableOpacity
              onPress={() => setCartModalOpen(true)}
              activeOpacity={0.88}
              className="flex-row items-center justify-between rounded-2xl bg-[#181920] px-4 py-3.5 shadow-lg">
              <View className="flex-row items-center">
                <View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-[#009DE0]">
                  <ShoppingBag size={18} color="#FFFFFF" strokeWidth={2.2} />
                </View>
                <View>
                  <Text className="text-[12px] font-medium text-[#D4D4D8]">
                    {totalCartItems} {totalCartItems === 1 ? 'item' : 'items'} in cart
                  </Text>
                  <Text className="text-[16px] font-extrabold text-white">₹{totalCartPrice}</Text>
                </View>
              </View>

              <View className="rounded-xl bg-[#56C2EC] px-4 py-2">
                <Text className="text-[13px] font-extrabold text-[#18202C]">View Cart</Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : null}
      </KeyboardAvoidingView>

      <AddressSheetModal visible={addressModalOpen} onClose={() => setAddressModalOpen(false)} />
      <ProfileSheetModal visible={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
      <QuickActionModal action={activeQuickAction} onClose={() => setActiveQuickAction(null)} />
      <CartSheetModal visible={cartModalOpen} onClose={() => setCartModalOpen(false)} />
    </SafeAreaView>
  );
}
