import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Share, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ChevronRight,
  ChevronUp,
  FlaskConical,
  Heart,
  MapPin,
  Minus,
  Pill,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
  Zap,
} from 'lucide-react-native';

import { AddressSheetModal } from '@/components/home/HomeModals';
import { OnboardingButton } from '@/components/onboarding/OnboardingPrimitives';
import { MEDICINE_PRODUCTS } from '@/constants/catalog';
import { TOP_BOOKED_TESTS } from '@/constants/labs';
import { CartProduct, PaymentMethodId, useCartStore } from '@/store/cartStore';
import { useOnboardingStore } from '@/store/onboardingStore';

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 29;

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const address = useOnboardingStore((s) => s.address);

  const items = useCartStore((s) => s.items);
  const wishlist = useCartStore((s) => s.wishlist);
  const paymentMethod = useCartStore((s) => s.paymentMethod);
  const addItem = useCartStore((s) => s.addItem);
  const decrementItem = useCartStore((s) => s.decrementItem);
  const moveToWishlist = useCartStore((s) => s.moveToWishlist);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const moveFromWishlistToCart = useCartStore((s) => s.moveFromWishlistToCart);
  const setPaymentMethod = useCartStore((s) => s.setPaymentMethod);
  const clearCart = useCartStore((s) => s.clearCart);

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [orderPlacedModal, setOrderPlacedModal] = useState(false);
  const [placedSummary, setPlacedSummary] = useState<{
    total: number;
    method: PaymentMethodId;
  } | null>(null);

  const entries = Object.values(items);
  const wishlistEntries = Object.values(wishlist);

  const itemSubtotal = entries.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0
  );
  const totalMrp = entries.reduce((sum, entry) => sum + entry.product.mrp * entry.quantity, 0);
  const savings = Math.max(0, totalMrp - itemSubtotal);
  const isFreeDelivery = itemSubtotal >= FREE_DELIVERY_THRESHOLD || itemSubtotal === 0;
  const deliveryCharge = isFreeDelivery ? 0 : DELIVERY_FEE;
  const grandTotal = itemSubtotal + deliveryCharge;
  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - itemSubtotal);

  const suggestions = useMemo<CartProduct[]>(() => {
    const combined: CartProduct[] = [
      ...MEDICINE_PRODUCTS.slice(0, 5).map((m) => ({
        id: m.id,
        name: m.name,
        packSize: m.packSize,
        price: m.price,
        mrp: m.mrp,
        kind: 'medicine' as const,
      })),
      ...TOP_BOOKED_TESTS.slice(0, 3).map((t) => ({
        id: t.id,
        name: t.name,
        packSize: t.testsCountLabel,
        price: t.price,
        mrp: t.mrp,
        kind: 'lab' as const,
      })),
    ];
    return combined.filter((item) => !items[item.id]);
  }, [items]);

  const deliveringToTitle = address.locationType
    ? address.locationType.charAt(0).toUpperCase() + address.locationType.slice(1)
    : 'My Place';

  const addressSubtitle = address.street
    ? `${address.street}${address.pincode ? `, ${address.pincode}` : ''}`
    : 'Tap Change to set your delivery address';

  const handleShareCart = async () => {
    if (entries.length === 0) return;
    const summaryLines = entries.map(
      (e) => `• ${e.product.name} × ${e.quantity} — ₹${e.product.price * e.quantity}`
    );
    try {
      await Share.share({
        message: `PharmacyWala Order Cart:\n${summaryLines.join('\n')}\nTotal: ₹${grandTotal}`,
      });
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  const handlePlaceOrder = () => {
    if (entries.length === 0) return;
    setPlacedSummary({ total: grandTotal, method: paymentMethod });
    setOrderPlacedModal(true);
    clearCart();
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F5F6F8]" edges={['top']}>
      {/* Top Header */}
      <View className="flex-row items-center justify-between border-b border-[#ECECEF] bg-white px-4 pb-3 pt-2">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="mr-3 h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E7] bg-white">
            <ArrowLeft size={19} color="#202125" strokeWidth={2.2} />
          </TouchableOpacity>
          <Text className="text-[19px] font-bold tracking-tight text-[#202125]">Checkout</Text>
        </View>

        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Search more items"
            className="h-10 w-10 items-center justify-center rounded-full border border-[#E4E4E7] bg-white">
            <Search size={18} color="#202125" strokeWidth={2.1} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleShareCart}
            activeOpacity={0.75}
            accessibilityRole="button"
            className="h-10 flex-row items-center rounded-full border border-[#E4E4E7] bg-white px-3.5">
            <Share2 size={16} color="#202125" strokeWidth={2.1} />
            <Text className="ml-1.5 text-[13.5px] font-bold text-[#202125]">Share</Text>
          </TouchableOpacity>
        </View>
      </View>

      {entries.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <View className="mb-4 h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
            <ShoppingBag size={36} color="#009DE0" strokeWidth={1.9} />
          </View>
          <Text className="text-[20px] font-extrabold text-[#202125]">Your cart is empty</Text>
          <Text className="mt-1.5 text-center text-[14px] text-[#71717A]">
            Add medicines or lab tests to review your checkout and pay via Razorpay.
          </Text>

          {wishlistEntries.length > 0 ? (
            <View className="mt-6 w-full rounded-2xl border border-[#ECECEF] bg-white p-4">
              <Text className="mb-2.5 text-[14px] font-bold text-[#202125]">
                Saved in wishlist ({wishlistEntries.length})
              </Text>
              {wishlistEntries.map((item) => (
                <View
                  key={item.id}
                  className="flex-row items-center justify-between border-t border-[#F4F4F5] py-2.5">
                  <View className="mr-3 flex-1">
                    <Text className="text-[13.5px] font-semibold text-[#202125]" numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text className="text-[12px] text-[#71717A]">₹{item.price}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => moveFromWishlistToCart(item.id)}
                    className="rounded-lg border border-[#BFB2FC] bg-[#DAD1FF] px-3 py-1.5">
                    <Text className="text-[12px] font-bold text-[#181920]">Move to cart</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ) : null}

          <View className="mt-6 w-full">
            <OnboardingButton
              title="Browse medicines"
              variant="sky"
              onPress={() => router.back()}
            />
          </View>
        </View>
      ) : (
        <>
          <ScrollView
            className="flex-1"
            contentContainerClassName="px-3.5 pt-3 pb-8"
            showsVerticalScrollIndicator={false}>
            {/* Free Delivery Progress Strip */}
            <View
              className={`mb-3 flex-row items-center rounded-2xl border px-3.5 py-2.5 ${
                isFreeDelivery ? 'border-[#BFB2FC] bg-[#DAD1FF]' : 'border-[#BAE6FD] bg-[#F0F9FF]'
              }`}>
              <Truck size={16} color={isFreeDelivery ? '#181920' : '#0284C7'} strokeWidth={2.2} />
              <Text
                className={`ml-2 flex-1 text-[12.5px] font-semibold ${
                  isFreeDelivery ? 'text-[#181920]' : 'text-[#0B5E82]'
                }`}>
                {isFreeDelivery
                  ? 'Yay! Free delivery unlocked on orders above ₹499'
                  : `Add ₹${remainingForFreeDelivery} more for FREE delivery above ₹499`}
              </Text>
            </View>

            {/* Cart Items Card */}
            <View className="overflow-hidden rounded-2xl border border-[#ECECEF] bg-white px-3.5">
              {entries.map(({ product, quantity }, idx) => {
                const isLab = product.kind === 'lab';
                const rowPrice = product.price * quantity;
                const rowMrp = product.mrp * quantity;

                return (
                  <View
                    key={product.id}
                    className={`flex-row items-center py-4 ${
                      idx < entries.length - 1 ? 'border-b border-[#F1F1F3]' : ''
                    }`}>
                    {/* Left Thumbnail */}
                    <View
                      className={`mr-3 h-16 w-16 items-center justify-center rounded-xl border border-[#F1F1F4] ${
                        isLab ? 'bg-[#E7F6F5]' : 'bg-[#F0F9FF]'
                      }`}>
                      {isLab ? (
                        <FlaskConical size={26} color="#0B7A75" strokeWidth={1.9} />
                      ) : (
                        <Pill size={26} color="#0284C7" strokeWidth={1.9} />
                      )}
                    </View>

                    {/* Middle Product Info */}
                    <View className="mr-3 flex-1">
                      <Text
                        className="text-[14.5px] font-semibold leading-[19px] text-[#202125]"
                        numberOfLines={2}>
                        {product.name}
                      </Text>
                      <Text className="mt-0.5 text-[12px] text-[#71717A]" numberOfLines={1}>
                        {product.packSize}
                      </Text>
                      <TouchableOpacity
                        onPress={() => moveToWishlist(product.id)}
                        activeOpacity={0.7}
                        className="mt-1.5 self-start">
                        <Text className="text-[12px] font-medium text-[#52525B] underline">
                          Move to wishlist
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {/* Right Stepper + Price */}
                    <View className="items-end">
                      <View className="h-9 flex-row items-center rounded-xl border border-[#BFB2FC] bg-[#DAD1FF] px-1.5">
                        <TouchableOpacity
                          onPress={() => decrementItem(product.id)}
                          hitSlop={6}
                          className="h-7 w-7 items-center justify-center">
                          <Minus size={14} color="#181920" strokeWidth={2.6} />
                        </TouchableOpacity>
                        <Text className="mx-2 text-[13.5px] font-extrabold text-[#181920]">
                          {quantity}
                        </Text>
                        <TouchableOpacity
                          onPress={() => addItem(product)}
                          hitSlop={6}
                          className="h-7 w-7 items-center justify-center">
                          <Plus size={14} color="#181920" strokeWidth={2.6} />
                        </TouchableOpacity>
                      </View>

                      <View className="mt-1.5 flex-row items-baseline gap-1.5">
                        {rowMrp > rowPrice ? (
                          <Text className="text-[12px] text-[#9CA3AF] line-through">₹{rowMrp}</Text>
                        ) : null}
                        <Text className="text-[14px] font-extrabold text-[#202125]">
                          ₹{rowPrice}
                        </Text>
                      </View>
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Saved Wishlist Quick Re-add */}
            {wishlistEntries.length > 0 ? (
              <View className="mt-4 rounded-2xl border border-[#ECECEF] bg-white p-3.5">
                <Text className="mb-2 text-[14px] font-bold text-[#202125]">
                  Moved to wishlist ({wishlistEntries.length})
                </Text>
                {wishlistEntries.map((item) => (
                  <View
                    key={item.id}
                    className="flex-row items-center justify-between border-t border-[#F4F4F5] py-2">
                    <Text
                      className="mr-3 flex-1 text-[13px] font-medium text-[#3F3F46]"
                      numberOfLines={1}>
                      {item.name} • ₹{item.price}
                    </Text>
                    <TouchableOpacity
                      onPress={() => moveFromWishlistToCart(item.id)}
                      className="rounded-lg border border-[#BFB2FC] bg-[#DAD1FF] px-2.5 py-1">
                      <Text className="text-[12px] font-bold text-[#181920]">+ Add</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            ) : null}

            {/* You Might Also Like Carousel */}
            {suggestions.length > 0 ? (
              <View className="mt-5">
                <Text className="mb-3 px-0.5 text-[18px] font-extrabold tracking-tight text-[#202125]">
                  You might also like
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ gap: 10 }}>
                  {suggestions.map((item) => {
                    const isWishlisted = Boolean(wishlist[item.id]);
                    const isLab = item.kind === 'lab';

                    return (
                      <View
                        key={item.id}
                        style={{ width: 138 }}
                        className="justify-between rounded-2xl border border-[#ECECEF] bg-white p-2.5">
                        <View>
                          <View
                            className={`relative mb-2 h-24 items-center justify-center rounded-xl ${
                              isLab ? 'bg-[#E7F6F5]' : 'bg-[#F0F9FF]'
                            }`}>
                            {isLab ? (
                              <FlaskConical size={30} color="#0B7A75" strokeWidth={1.9} />
                            ) : (
                              <Pill size={30} color="#0284C7" strokeWidth={1.9} />
                            )}
                            <TouchableOpacity
                              onPress={() => toggleWishlist(item)}
                              hitSlop={8}
                              className="absolute right-1.5 top-1.5 h-7 w-7 items-center justify-center rounded-full bg-white/90">
                              <Heart
                                size={14}
                                color={isWishlisted ? '#E11D48' : '#71717A'}
                                fill={isWishlisted ? '#E11D48' : 'transparent'}
                                strokeWidth={2}
                              />
                            </TouchableOpacity>
                          </View>

                          <Text
                            className="text-[12.5px] font-bold leading-[16px] text-[#202125]"
                            numberOfLines={2}>
                            {item.name}
                          </Text>
                          <Text className="mt-0.5 text-[11px] text-[#71717A]" numberOfLines={1}>
                            {item.packSize}
                          </Text>
                        </View>

                        <View className="mt-2.5 flex-row items-center justify-between">
                          <Text className="text-[13.5px] font-extrabold text-[#202125]">
                            ₹{item.price}
                          </Text>
                          <TouchableOpacity
                            onPress={() => addItem(item)}
                            activeOpacity={0.8}
                            className="rounded-lg border border-[#181920] bg-[#DAD1FF] px-2.5 py-1">
                            <Text className="text-[11.5px] font-extrabold text-[#181920]">ADD</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
            ) : null}

            {/* Compact Bill Summary */}
            <View className="mt-5 rounded-2xl border border-[#ECECEF] bg-white p-4">
              <Text className="mb-2.5 text-[15px] font-extrabold text-[#202125]">Bill details</Text>
              <View className="flex-row justify-between py-1">
                <Text className="text-[13.5px] text-[#52525B]">Items total</Text>
                <Text className="text-[13.5px] font-semibold text-[#202125]">₹{itemSubtotal}</Text>
              </View>
              {savings > 0 ? (
                <View className="flex-row justify-between py-1">
                  <Text className="text-[13.5px] text-[#52525B]">Total discount</Text>
                  <Text className="text-[13.5px] font-bold text-[#181920]">-₹{savings}</Text>
                </View>
              ) : null}
              <View className="flex-row justify-between py-1">
                <Text className="text-[13.5px] text-[#52525B]">Delivery fee</Text>
                <Text
                  className={`text-[13.5px] font-bold ${
                    deliveryCharge === 0 ? 'text-[#181920]' : 'text-[#202125]'
                  }`}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </Text>
              </View>
              <View className="mt-2 flex-row justify-between border-t border-[#F1F1F3] pt-2.5">
                <Text className="text-[15px] font-extrabold text-[#202125]">Grand total</Text>
                <Text className="text-[15px] font-extrabold text-[#202125]">₹{grandTotal}</Text>
              </View>
            </View>
          </ScrollView>

          {/* Pinned Bottom Checkout Dock */}
          <View
            style={{
              paddingBottom: Math.max(insets.bottom, 12),
              shadowColor: '#000000',
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.08,
              shadowRadius: 10,
              elevation: 14,
            }}
            className="relative bg-white px-4 pt-2.5">
            {/* Soft Upward Top Shadow */}
            <View
              pointerEvents="none"
              style={{ position: 'absolute', top: -14, left: 0, right: 0, height: 14 }}>
              <Svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
                <Defs>
                  <LinearGradient id="dockTopShadow" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor="#000000" stopOpacity="0" />
                    <Stop offset="1" stopColor="#000000" stopOpacity="0.07" />
                  </LinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100" height="100" fill="url(#dockTopShadow)" />
              </Svg>
            </View>

            {/* Delivering To Strip */}
            <View className="mb-3 flex-row items-center justify-between border-b border-[#F1F1F3] pb-2.5">
              <View className="mr-3 flex-1 flex-row items-center">
                <View className="mr-2.5 h-8 w-8 items-center justify-center rounded-full bg-[#FEF3C7]">
                  <MapPin size={16} color="#D97706" strokeWidth={2.3} />
                </View>
                <View className="flex-1">
                  <Text className="text-[13.5px] text-[#202125]">
                    Delivering to <Text className="font-extrabold">{deliveringToTitle}</Text>
                  </Text>
                  <Text className="text-[12px] text-[#71717A]" numberOfLines={1}>
                    {addressSubtitle}
                  </Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setAddressModalOpen(true)} activeOpacity={0.7}>
                <Text className="text-[13.5px] font-bold text-[#181920]">Change</Text>
              </TouchableOpacity>
            </View>

            {/* Pay Using + Place Order CTA */}
            <View className="flex-row items-center gap-3">
              <TouchableOpacity
                onPress={() => setPaymentModalOpen(true)}
                activeOpacity={0.75}
                className="min-w-[120px] py-1">
                <View className="flex-row items-center">
                  <View className="mr-1.5 h-5 w-5 items-center justify-center rounded border border-[#E4E4E7] bg-[#072654]">
                    <Zap size={11} color="#3395FF" fill="#3395FF" />
                  </View>
                  <Text className="text-[10.5px] font-bold uppercase tracking-wide text-[#71717A]">
                    PAY USING
                  </Text>
                  <ChevronUp
                    size={13}
                    color="#202125"
                    strokeWidth={2.4}
                    style={{ marginLeft: 2 }}
                  />
                </View>
                <Text className="mt-0.5 text-[14px] font-extrabold text-[#202125]">
                  {paymentMethod === 'razorpay' ? 'Razorpay' : 'Cash on Delivery'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handlePlaceOrder}
                activeOpacity={0.86}
                className="h-14 flex-1 flex-row items-center justify-between rounded-2xl bg-[#181920] px-4">
                <View>
                  <Text className="text-[15.5px] font-extrabold text-white">₹{grandTotal}</Text>
                  <Text className="text-[10px] font-bold uppercase tracking-wider text-white/75">
                    TOTAL
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <Text className="text-[15px] font-extrabold text-white">Place Order</Text>
                  <ChevronRight
                    size={17}
                    color="#FFFFFF"
                    strokeWidth={2.6}
                    style={{ marginLeft: 2 }}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}

      {/* Address & Location Type Modal */}
      <AddressSheetModal visible={addressModalOpen} onClose={() => setAddressModalOpen(false)} />

      {/* Payment Method Modal (Razorpay Ready) */}
      <Modal
        visible={paymentModalOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setPaymentModalOpen(false)}>
        <View className="flex-1 justify-end bg-black/40">
          <Pressable className="flex-1" onPress={() => setPaymentModalOpen(false)} />
          <SafeAreaView edges={['bottom']} className="rounded-t-3xl bg-white px-5 pb-4 pt-5">
            <View className="mb-4 flex-row items-center justify-between">
              <Text className="text-[20px] font-bold text-[#202125]">Select payment option</Text>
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
                    <View className="flex-row items-center">
                      <Text className="text-[16px] font-extrabold text-[#202125]">Razorpay</Text>
                      <View className="ml-2 rounded-full bg-[#DBEAFE] px-2 py-0.5">
                        <Text className="text-[10px] font-bold text-[#1D4ED8]">Recommended</Text>
                      </View>
                    </View>
                    <Text className="mt-0.5 text-[12.5px] text-[#52525B]">
                      UPI (GPay, PhonePe), Cards & Netbanking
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
                    <Text className="mt-0.5 text-[12.5px] text-[#52525B]">
                      Pay by cash or scan UPI QR at your door
                    </Text>
                  </View>
                </View>
                {paymentMethod === 'cod' ? (
                  <CheckCircle2 size={20} color="#181920" strokeWidth={2.3} />
                ) : null}
              </TouchableOpacity>
            </View>

            <View className="mt-4 flex-row items-center justify-center">
              <ShieldCheck size={14} color="#71717A" strokeWidth={2} />
              <Text className="ml-1.5 text-[12px] text-[#71717A]">
                100% secure checkout powered by Razorpay
              </Text>
            </View>
          </SafeAreaView>
        </View>
      </Modal>

      {/* Order Confirmation Modal */}
      <Modal
        visible={orderPlacedModal}
        transparent
        animationType="fade"
        onRequestClose={() => setOrderPlacedModal(false)}>
        <View className="flex-1 items-center justify-center bg-black/45 px-5">
          <View className="w-full items-center rounded-3xl bg-white p-6">
            <View className="mb-3 h-16 w-16 items-center justify-center rounded-full bg-[#DAD1FF]">
              <CheckCircle2 size={34} color="#181920" strokeWidth={2.2} />
            </View>
            <Text className="text-[21px] font-extrabold text-[#202125]">
              Order Placed (Preview)
            </Text>
            <Text className="mt-2 text-center text-[14px] leading-[20px] text-[#52525B]">
              Total ₹{placedSummary?.total ?? 0} via{' '}
              <Text className="font-bold text-[#202125]">
                {placedSummary?.method === 'razorpay' ? 'Razorpay' : 'Cash on Delivery'}
              </Text>
              . Delivering to {deliveringToTitle} ({address.street || 'your saved address'}).
            </Text>
            <View className="mt-6 w-full">
              <OnboardingButton
                title="Back to Home"
                variant="sky"
                onPress={() => {
                  setOrderPlacedModal(false);
                  router.replace('/(drawer)');
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
