import React, { memo, useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';

const SEARCH_SUGGESTIONS = [
  'medicines...',
  'Dolo 650mg...',
  'skin care...',
  'vitamins & zinc...',
  'cough syrup...',
  'BP monitor...',
];

const TypewriterPlaceholder = memo(function TypewriterPlaceholder() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const currentWord = SEARCH_SUGGESTIONS[wordIndex];
    let delay = isDeleting ? 42 : 78;

    if (!isDeleting && charCount === currentWord.length) {
      delay = 1400;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentWord.length) {
          setCharCount((c) => c + 1);
        } else {
          setIsDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((idx) => (idx + 1) % SEARCH_SUGGESTIONS.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, wordIndex]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 520);
    return () => clearInterval(cursorTimer);
  }, []);

  const typedText = SEARCH_SUGGESTIONS[wordIndex].slice(0, charCount);

  return (
    <View pointerEvents="none" className="absolute inset-0 flex-row items-center">
      <Text
        className="text-[13.5px] font-medium text-[#71717A]"
        style={{ includeFontPadding: false }}
        numberOfLines={1}>
        Search <Text className="font-semibold text-[#3F3F46]">{typedText}</Text>
        <Text className={showCursor ? 'text-[#009DE0]' : 'text-transparent'}>|</Text>
      </Text>
    </View>
  );
});

interface AnimatedSearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

/**
 * Vertically centered search pill that pauses auto-typing animation immediately on focus.
 */
export function AnimatedSearchBar({ value, onChangeText }: AnimatedSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const showAnimatedPlaceholder = !isFocused && value.length === 0;

  return (
    <View
      className={`h-12 flex-1 flex-row items-center rounded-full border bg-[#FAFAFA] px-3.5 ${
        isFocused ? 'border-[#009DE0] bg-white' : 'border-[#E4E4E7]'
      }`}>
      <Search size={17} color="#009DE0" strokeWidth={2.3} />

      <View className="relative ml-2 h-full flex-1 justify-center">
        {showAnimatedPlaceholder ? <TypewriterPlaceholder /> : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={isFocused ? 'Search medicines, care...' : undefined}
          placeholderTextColor="#9CA3AF"
          className="h-full w-full p-0 text-[14px] font-medium text-[#202125]"
          style={{ textAlignVertical: 'center', includeFontPadding: false }}
          returnKeyType="search"
          autoCorrect={false}
        />
      </View>

      {value.length > 0 ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8}>
          <X size={16} color="#71717A" strokeWidth={2.2} />
        </Pressable>
      ) : null}
    </View>
  );
}
