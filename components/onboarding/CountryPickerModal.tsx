import React, { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Search, X } from 'lucide-react-native';

import { COUNTRIES, CountryOption } from '@/constants/countries';

interface CountryPickerModalProps {
  visible: boolean;
  selectedCode: string;
  showDialCode?: boolean;
  title?: string;
  onSelect: (country: CountryOption) => void;
  onClose: () => void;
}

/**
 * Searchable bottom-sheet modal for choosing a country or calling code.
 */
export function CountryPickerModal({
  visible,
  selectedCode,
  showDialCode = false,
  title = 'Select country',
  onSelect,
  onClose,
}: CountryPickerModalProps) {
  const [query, setQuery] = useState('');

  const filteredCountries = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return COUNTRIES;
    return COUNTRIES.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.dialCode.includes(trimmed) ||
        item.code.toLowerCase().includes(trimmed)
    );
  }, [query]);

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <View className="flex-1 justify-end bg-black/40">
        <Pressable className="flex-1" onPress={handleClose} />
        <SafeAreaView
          edges={['bottom']}
          className="max-h-[78%] rounded-t-3xl bg-white px-5 pb-2 pt-4">
          <View className="mb-3 flex-row items-center justify-between">
            <Text className="text-[20px] font-bold text-[#202125]">{title}</Text>
            <TouchableOpacity
              onPress={handleClose}
              className="h-9 w-9 items-center justify-center rounded-full bg-[#F5F4F0]">
              <X size={18} color="#202125" strokeWidth={2.2} />
            </TouchableOpacity>
          </View>

          <View className="mb-3 h-12 flex-row items-center rounded-2xl bg-[#F5F4F0] px-3.5">
            <Search size={18} color="#71717A" strokeWidth={2} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search country or code"
              placeholderTextColor="#9CA3AF"
              className="ml-2.5 flex-1 text-[15px] text-[#202125]"
            />
          </View>

          <FlatList
            data={filteredCountries}
            keyExtractor={(item) => item.code}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = item.code === selectedCode;
              return (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item);
                    handleClose();
                  }}
                  activeOpacity={0.7}
                  className={`flex-row items-center justify-between rounded-2xl px-3 py-3.5 ${
                    isSelected ? 'bg-[#EBF8FD]' : 'bg-white'
                  }`}>
                  <View className="flex-1 flex-row items-center">
                    <Text className="mr-3 text-[22px]">{item.flag}</Text>
                    <Text className="text-[16px] font-medium text-[#202125]">{item.name}</Text>
                    {showDialCode ? (
                      <Text className="ml-2 text-[14px] font-medium text-[#71717A]">
                        ({item.dialCode})
                      </Text>
                    ) : null}
                  </View>
                  {isSelected ? <Check size={18} color="#009DE0" strokeWidth={2.5} /> : null}
                </TouchableOpacity>
              );
            }}
          />
        </SafeAreaView>
      </View>
    </Modal>
  );
}
