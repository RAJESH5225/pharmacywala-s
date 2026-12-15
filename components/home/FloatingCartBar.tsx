import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { ShoppingBag } from 'lucide-react-native';

interface FloatingCartBarProps {
  totalItems: number;
  totalPrice: number;
  subtitleSuffix?: string;
  onPress: () => void;
}

/**
 * Sticky floating bottom cart summary bar using the pastel periwinkle (#DAD1FF) palette.
 */
export function FloatingCartBar({
  totalItems,
  totalPrice,
  subtitleSuffix = 'in cart',
  onPress,
}: FloatingCartBarProps) {
  if (totalItems <= 0) return null;

  return (
    <View className="absolute bottom-3 left-4 right-4">
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.88}
        className="flex-row items-center justify-between rounded-2xl border border-[#BFB2FC] bg-[#DAD1FF] px-4 py-3.5 shadow-lg">
        <View className="flex-row items-center">
          <View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-[#181920]">
            <ShoppingBag size={18} color="#FFFFFF" strokeWidth={2.2} />
          </View>
          <View>
            <Text className="text-[12px] font-semibold text-[#181920]/75">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} {subtitleSuffix}
            </Text>
            <Text className="text-[16px] font-extrabold text-[#181920]">₹{totalPrice}</Text>
          </View>
        </View>

        <View className="rounded-xl bg-[#181920] px-4 py-2">
          <Text className="text-[13px] font-extrabold text-white">View Cart</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
