import { create } from 'zustand';

export type DeliveryLocationType = 'apartment' | 'house' | 'office' | 'hotel' | 'other';

export interface OnboardingAddress {
  street: string;
  pincode: string;
  locationType: DeliveryLocationType | null;
}

export interface OnboardingState {
  isOnboarded: boolean;
  email: string;
  isEmailVerified: boolean;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  address: OnboardingAddress;

  setEmail: (email: string) => void;
  setEmailVerified: (verified: boolean) => void;
  setProfileNames: (firstName: string, lastName: string) => void;
  setPhoneNumber: (phoneNumber: string) => void;
  setAddressDetails: (street: string, pincode: string) => void;
  setLocationType: (locationType: DeliveryLocationType) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

const initialState = {
  isOnboarded: false,
  email: '',
  isEmailVerified: false,
  firstName: '',
  lastName: '',
  phoneNumber: '',
  address: {
    street: '',
    pincode: '',
    locationType: null as DeliveryLocationType | null,
  },
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  ...initialState,

  setEmail: (email) => set({ email }),
  setEmailVerified: (isEmailVerified) => set({ isEmailVerified }),
  setProfileNames: (firstName, lastName) => set({ firstName, lastName }),
  setPhoneNumber: (phoneNumber) => set({ phoneNumber }),
  setAddressDetails: (street, pincode) =>
    set((state) => ({
      address: { ...state.address, street, pincode },
    })),
  setLocationType: (locationType) =>
    set((state) => ({
      address: { ...state.address, locationType },
    })),
  completeOnboarding: () => set({ isOnboarded: true }),
  resetOnboarding: () => set(initialState),
}));
