import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronDown, ChevronRight, X } from 'lucide-react-native';

interface OnboardingScreenWrapperProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  scrollable?: boolean;
  header?: React.ReactNode;
}

/**
 * Shared layout wrapper with safe-area padding, keyboard avoidance, and pinned footer support.
 */
export function OnboardingScreenWrapper({
  children,
  footer,
  scrollable = true,
  header,
}: OnboardingScreenWrapperProps) {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 12}>
        {header}
        {scrollable ? (
          <ScrollView
            className="flex-1"
            contentContainerClassName="flex-grow px-5 pt-2 pb-6"
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
            showsVerticalScrollIndicator={false}>
            {children}
          </ScrollView>
        ) : (
          <View className="flex-1 px-5 pb-4 pt-2">{children}</View>
        )}
        {footer ? <View className="bg-white px-5 pb-4 pt-2">{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

interface CircleIconButtonProps {
  onPress: () => void;
  icon?: React.ReactNode;
  accessibilityLabel?: string;
}

/**
 * Circular warm-gray action button used for back navigation and inline header actions.
 */
export function CircleIconButton({
  onPress,
  icon,
  accessibilityLabel = 'Go back',
}: CircleIconButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="h-11 w-11 items-center justify-center rounded-full bg-[#F5F4F0]">
      {icon ?? <ArrowLeft size={20} color="#202125" strokeWidth={2.2} />}
    </TouchableOpacity>
  );
}

type ButtonVariant = 'sky' | 'dark' | 'soft' | 'softBlue';

interface OnboardingButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  leftIcon?: React.ReactNode;
}

const BUTTON_STYLES: Record<
  ButtonVariant,
  { container: string; disabledContainer: string; text: string; disabledText: string }
> = {
  sky: {
    container: 'bg-[#56C2EC]',
    disabledContainer: 'bg-[#D7F1FC]',
    text: 'text-[#18202C]',
    disabledText: 'text-[#7CCBE9]',
  },
  dark: {
    container: 'bg-[#181920]',
    disabledContainer: 'bg-[#D4D4D8]',
    text: 'text-white',
    disabledText: 'text-[#71717A]',
  },
  soft: {
    container: 'bg-[#F5F4F0]',
    disabledContainer: 'bg-[#F5F4F0]',
    text: 'text-[#202125]',
    disabledText: 'text-[#A1A1AA]',
  },
  softBlue: {
    container: 'bg-[#E3F5FC]',
    disabledContainer: 'bg-[#F0F9FF]',
    text: 'text-[#0B5E82]',
    disabledText: 'text-[#7DD3FC]',
  },
};

/**
 * Rounded full-width action button matching the onboarding visual hierarchy.
 */
export function OnboardingButton({
  title,
  onPress,
  disabled = false,
  variant = 'sky',
  leftIcon,
}: OnboardingButtonProps) {
  const palette = BUTTON_STYLES[variant];
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.82}
      accessibilityRole="button"
      className={`h-14 w-full flex-row items-center justify-center rounded-2xl px-5 ${
        disabled ? palette.disabledContainer : palette.container
      }`}>
      {leftIcon ? <View className="mr-2.5">{leftIcon}</View> : null}
      <Text
        className={`text-[16px] font-semibold tracking-tight ${
          disabled ? palette.disabledText : palette.text
        }`}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

interface InsetInputProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText?: (text: string) => void;
  disabled?: boolean;
  clearable?: boolean;
  showCounter?: boolean;
  maxLength?: number;
  error?: string;
}

/**
 * Rounded outlined text input with an inset top label, optional clear button, and character counter.
 */
export function InsetTextInput({
  label,
  value,
  onChangeText,
  disabled = false,
  clearable = false,
  showCounter = false,
  maxLength,
  error,
  ...rest
}: InsetInputProps) {
  const [focused, setFocused] = useState(false);

  const borderClass = error
    ? 'border-[1.5px] border-[#DC2626] bg-white'
    : disabled
      ? 'border border-[#E4E3DF] bg-[#F5F4F0]'
      : focused
        ? 'border-[1.5px] border-[#009DE0] bg-white'
        : 'border border-[#D8D8DC] bg-white';

  const labelColorClass = error ? 'text-[#DC2626]' : focused ? 'text-[#0B5E82]' : 'text-[#71717A]';

  return (
    <View className="w-full">
      <View className={`min-h-[60px] justify-center rounded-2xl px-4 py-2 ${borderClass}`}>
        <Text className={`text-[12px] font-medium ${labelColorClass}`}>{label}</Text>
        <View className="mt-0.5 flex-row items-center">
          <TextInput
            value={value}
            onChangeText={onChangeText}
            editable={!disabled}
            maxLength={maxLength}
            onFocus={(e) => {
              setFocused(true);
              rest.onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              rest.onBlur?.(e);
            }}
            placeholderTextColor="#A1A1AA"
            className={`flex-1 p-0 text-[16px] font-medium ${
              disabled ? 'text-[#9CA3AF]' : 'text-[#202125]'
            }`}
            {...rest}
          />
          {clearable && value.length > 0 && !disabled ? (
            <Pressable
              onPress={() => onChangeText?.('')}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={`Clear ${label}`}
              className="ml-2 h-6 w-6 items-center justify-center rounded-full bg-[#D4D4D8]">
              <X size={14} color="#FFFFFF" strokeWidth={2.5} />
            </Pressable>
          ) : null}
        </View>
      </View>
      {error || (showCounter && maxLength) ? (
        <View className="mt-1.5 flex-row items-center justify-between px-1">
          <Text className="text-[12px] text-[#DC2626]">{error ?? ''}</Text>
          {showCounter && maxLength ? (
            <Text className="text-[12px] text-[#71717A]">
              {value.length}/{maxLength}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

interface InsetSelectFieldProps {
  label: string;
  value: string;
  onPress: () => void;
  chevronType?: 'right' | 'down';
  leftPrefix?: string;
}

/**
 * Selectable inset-label field matching the input box geometry.
 */
export function InsetSelectField({
  label,
  value,
  onPress,
  chevronType = 'right',
  leftPrefix,
}: InsetSelectFieldProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      className="min-h-[60px] w-full flex-row items-center justify-between rounded-2xl border border-[#D8D8DC] bg-white px-4 py-2">
      <View className="flex-1">
        <Text className="text-[12px] font-medium text-[#71717A]">{label}</Text>
        <View className="mt-0.5 flex-row items-center">
          {leftPrefix ? <Text className="mr-2 text-[17px]">{leftPrefix}</Text> : null}
          <Text className="text-[16px] font-medium text-[#202125]" numberOfLines={1}>
            {value}
          </Text>
        </View>
      </View>
      {chevronType === 'down' ? (
        <ChevronDown size={20} color="#52525B" strokeWidth={2} />
      ) : (
        <ChevronRight size={20} color="#52525B" strokeWidth={2} />
      )}
    </TouchableOpacity>
  );
}
