import React, { memo, useState } from 'react';
import {
  Linking,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, MapPin, Navigation, PhoneCall, Store, X } from 'lucide-react-native';

export interface NearbyPharmacy {
  id: string;
  name: string;
  branch: string;
  distanceKm: string;
  address: string;
  hours: string;
  isOpen: boolean;
  phone: string;
}

const NEARBY_PHARMACIES: NearbyPharmacy[] = [
  {
    id: 'ph-1',
    name: 'PharmacyWala Hub',
    branch: 'Dhawas Road',
    distanceKm: '1.2 km',
    address: 'Plot 77, Vikas Nagar, Dhawas Road, Jaipur - 302021',
    hours: '7:00 AM - 11:00 PM',
    isOpen: true,
    phone: '+911412345601',
  },
  {
    id: 'ph-2',
    name: 'LifeCare Medicos',
    branch: 'Vaishali Nagar',
    distanceKm: '2.1 km',
    address: 'Shop 14, Amrapali Circle, Vaishali Nagar, Jaipur - 302021',
    hours: 'Open 24 Hours',
    isOpen: true,
    phone: '+911412345602',
  },
  {
    id: 'ph-3',
    name: 'Sanjeevani Chemist',
    branch: 'Malviya Nagar',
    distanceKm: '3.4 km',
    address: 'B-12, Gaurav Tower Marg, Malviya Nagar, Jaipur - 302017',
    hours: '8:00 AM - 10:30 PM',
    isOpen: true,
    phone: '+911412345603',
  },
  {
    id: 'ph-4',
    name: 'HealthPlus Pharmacy',
    branch: 'C-Scheme',
    distanceKm: '4.0 km',
    address: 'Ground Floor, Ahinsa Circle, C-Scheme, Jaipur - 302001',
    hours: '7:30 AM - 10:00 PM',
    isOpen: false,
    phone: '+911412345604',
  },
  {
    id: 'ph-5',
    name: 'Arogya Wellness Store',
    branch: 'Mansarovar',
    distanceKm: '4.8 km',
    address: 'Sector 6, Shipra Path, Near Metro, Mansarovar, Jaipur - 302020',
    hours: '8:00 AM - 11:00 PM',
    isOpen: true,
    phone: '+911412345605',
  },
];

async function openDirections(pharmacy: NearbyPharmacy) {
  const query = encodeURIComponent(`${pharmacy.name} ${pharmacy.branch} ${pharmacy.address}`);
  const url =
    Platform.OS === 'ios'
      ? `http://maps.apple.com/?q=${query}`
      : `https://www.google.com/maps/search/?api=1&query=${query}`;
  try {
    await Linking.openURL(url);
  } catch {
    // Ignore if maps app cannot open in simulator
  }
}

async function callPharmacy(phone: string) {
  try {
    await Linking.openURL(`tel:${phone}`);
  } catch {
    // Ignore if dialer cannot open in simulator
  }
}

function PharmacyCard({
  pharmacy,
  fullWidth = false,
}: {
  pharmacy: NearbyPharmacy;
  fullWidth?: boolean;
}) {
  return (
    <View
      style={fullWidth ? undefined : { width: 302 }}
      className={`justify-between rounded-3xl border border-[#ECECEF] bg-white p-4 shadow-sm ${
        fullWidth ? 'w-full' : ''
      }`}>
      <View>
        {/* Top Store Badge + Status */}
        <View className="flex-row items-start justify-between gap-2">
          <View className="flex-1 flex-row items-center">
            <View className="mr-3 h-11 w-11 items-center justify-center rounded-2xl bg-[#DAD1FF]">
              <Store size={20} color="#181920" strokeWidth={2.1} />
            </View>
            <View className="flex-1">
              <Text className="text-[15.5px] font-extrabold text-[#202125]" numberOfLines={1}>
                {pharmacy.name}
              </Text>
              <Text className="mt-0.5 text-[12px] font-semibold text-[#71717A]" numberOfLines={1}>
                {pharmacy.branch} • {pharmacy.distanceKm}
              </Text>
            </View>
          </View>

          <View
            className={`rounded-full px-2.5 py-1 ${
              pharmacy.isOpen ? 'bg-[#DCFCE7]' : 'bg-[#FEE2E2]'
            }`}>
            <Text
              className={`text-[10.5px] font-extrabold ${
                pharmacy.isOpen ? 'text-[#15803D]' : 'text-[#DC2626]'
              }`}>
              {pharmacy.isOpen ? 'Open' : 'Closed'}
            </Text>
          </View>
        </View>

        {/* Address & Hours Box */}
        <View className="mt-3.5 gap-2 rounded-2xl bg-[#F8FAFC] p-3">
          <View className="flex-row items-start">
            <MapPin size={15} color="#009DE0" strokeWidth={2.2} style={{ marginTop: 2 }} />
            <Text
              className="ml-2 flex-1 text-[12.5px] leading-[17px] text-[#3F3F46]"
              numberOfLines={2}>
              {pharmacy.address}
            </Text>
          </View>

          <View className="flex-row items-center">
            <Clock size={14} color="#71717A" strokeWidth={2.1} />
            <Text className="ml-2 text-[12px] font-semibold text-[#52525B]">{pharmacy.hours}</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="mt-3.5 flex-row items-center gap-2.5">
        <TouchableOpacity
          onPress={() => openDirections(pharmacy)}
          activeOpacity={0.78}
          className="h-10 flex-1 flex-row items-center justify-center rounded-xl bg-[#F5F4F0] px-3">
          <Navigation size={14} color="#202125" strokeWidth={2.2} />
          <Text className="ml-1.5 text-[13px] font-bold text-[#202125]">Directions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => callPharmacy(pharmacy.phone)}
          activeOpacity={0.84}
          className="h-10 flex-1 flex-row items-center justify-center rounded-xl bg-[#181920] px-3">
          <PhoneCall size={14} color="#FFFFFF" strokeWidth={2.2} />
          <Text className="ml-1.5 text-[13px] font-bold text-white">Call Shop</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/**
 * Horizontal carousel of 5 nearby pharmacy shops placed at the bottom of the Home page.
 */
export const NearbyPharmaciesSection = memo(function NearbyPharmaciesSection() {
  const [viewAllOpen, setViewAllOpen] = useState(false);

  return (
    <View className="mt-7">
      <View className="mb-3 flex-row items-center justify-between px-4">
        <Text className="text-[19px] font-extrabold tracking-tight text-[#202125]">
          Pharmacies Near You
        </Text>
        <TouchableOpacity onPress={() => setViewAllOpen(true)} activeOpacity={0.7}>
          <Text className="text-[13.5px] font-bold text-[#009DE0]">View More</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
        {NEARBY_PHARMACIES.map((pharmacy) => (
          <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} />
        ))}
      </ScrollView>

      {/* View All 5 Pharmacies Modal */}
      <Modal
        visible={viewAllOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setViewAllOpen(false)}>
        <View className="flex-1 justify-end bg-black/40">
          <Pressable className="flex-1" onPress={() => setViewAllOpen(false)} />
          <SafeAreaView
            edges={['bottom']}
            className="max-h-[85%] rounded-t-3xl bg-[#F5F6F8] px-4 pb-4 pt-5">
            <View className="mb-3 flex-row items-center justify-between px-1">
              <Text className="text-[20px] font-extrabold text-[#202125]">
                Pharmacies Near You ({NEARBY_PHARMACIES.length})
              </Text>
              <TouchableOpacity
                onPress={() => setViewAllOpen(false)}
                className="h-9 w-9 items-center justify-center rounded-full bg-white">
                <X size={18} color="#202125" strokeWidth={2.2} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="gap-3 pb-4">
              {NEARBY_PHARMACIES.map((pharmacy) => (
                <PharmacyCard key={pharmacy.id} pharmacy={pharmacy} fullWidth />
              ))}
            </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
});
