import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

/**
 * Flat pastel pharmacy and neighborhood clinic illustration for the address screen footer.
 */
export function MedicalStorefrontIllustration() {
  return (
    <View className="w-full items-center pt-4">
      <Svg width="340" height="175" viewBox="0 0 340 175" fill="none">
        {/* Soft clouds */}
        <Path
          d="M24 44C24 38 29 34 35 34C37 29 43 26 49 28C54 24 63 26 65 33C70 33 74 37 74 42C74 46 70 49 66 49H31C27 49 24 47 24 44Z"
          fill="#CBEFFD"
        />
        <Path
          d="M128 24C128 20 132 17 136 17C138 13 143 11 147 13C151 10 157 12 159 17C163 17 166 20 166 24C166 27 163 29 159 29H133C130 29 128 27 128 24Z"
          fill="#CBEFFD"
        />
        <Path
          d="M250 38C250 34 253 31 258 31C260 27 265 25 269 27C273 24 279 26 281 31C285 31 288 34 288 38C288 41 285 43 281 43H255C252 43 250 41 250 38Z"
          fill="#CBEFFD"
        />

        {/* Back tall medical clinic building */}
        <Rect x="142" y="42" width="60" height="128" rx="3" fill="#B5F2B8" />
        <Rect x="150" y="34" width="44" height="10" rx="2" fill="#8AE092" />
        <Path d="M161 60C161 53 166 48 172 48C178 48 183 53 183 60V69H161V60Z" fill="#E3F8FD" />
        <Rect x="150" y="79" width="12" height="12" rx="2" fill="#FFF7D6" />
        <Rect x="166" y="79" width="12" height="12" rx="2" fill="#E3F8FD" />
        <Rect x="182" y="79" width="12" height="12" rx="2" fill="#FFF7D6" />
        <Rect x="150" y="97" width="12" height="12" rx="2" fill="#E3F8FD" />
        <Rect x="166" y="97" width="12" height="12" rx="2" fill="#FFF7D6" />
        <Rect x="182" y="97" width="12" height="12" rx="2" fill="#E3F8FD" />

        {/* Left mid building */}
        <Rect x="50" y="66" width="92" height="104" rx="2" fill="#E0F6FA" />
        <Rect x="50" y="62" width="92" height="6" fill="#46B34A" />
        <Rect x="62" y="78" width="12" height="12" rx="1.5" fill="#FEF4B8" />
        <Rect x="82" y="78" width="12" height="12" rx="1.5" fill="#FEF4B8" />
        <Rect x="102" y="78" width="12" height="12" rx="1.5" fill="#FEF4B8" />
        <Rect x="122" y="78" width="12" height="12" rx="1.5" fill="#C4EEF8" />
        <Rect x="62" y="98" width="12" height="12" rx="1.5" fill="#C4EEF8" />
        <Rect x="82" y="98" width="12" height="12" rx="1.5" fill="#FEF4B8" />
        <Rect x="102" y="98" width="12" height="12" rx="1.5" fill="#FEF4B8" />
        <Rect x="122" y="98" width="12" height="12" rx="1.5" fill="#FEF4B8" />

        {/* Right pastel building */}
        <Rect x="202" y="78" width="70" height="92" rx="2" fill="#DFF7F2" />
        <Rect x="212" y="90" width="14" height="12" rx="2" fill="#FFFFFF" />
        <Rect x="232" y="90" width="14" height="12" rx="2" fill="#FFFFFF" />
        <Rect x="252" y="90" width="12" height="12" rx="2" fill="#FFFFFF" />

        {/* Front Left Pharmacy Store */}
        <Rect x="18" y="114" width="150" height="56" rx="3" fill="#B5EDFA" />
        <Rect x="14" y="108" width="158" height="14" rx="2" fill="#52C5F2" />
        {/* Striped Awning Left */}
        <Path d="M14 122H106L110 134H10L14 122Z" fill="#45B649" />
        <Rect x="22" y="122" width="10" height="12" fill="#FFFFFF" />
        <Rect x="42" y="122" width="10" height="12" fill="#FFFFFF" />
        <Rect x="62" y="122" width="10" height="12" fill="#FFFFFF" />
        <Rect x="82" y="122" width="10" height="12" fill="#FFFFFF" />
        {/* Striped Awning Right */}
        <Path d="M112 122H172L176 134H108L112 122Z" fill="#45B649" />
        <Rect x="122" y="122" width="9" height="12" fill="#FFFFFF" />
        <Rect x="140" y="122" width="9" height="12" fill="#FFFFFF" />
        <Rect x="158" y="122" width="9" height="12" fill="#FFFFFF" />
        {/* Pharmacy Windows & Door */}
        <Rect x="32" y="138" width="46" height="24" rx="2" fill="#E8FBFF" />
        <Rect x="86" y="138" width="20" height="32" rx="2" fill="#82DDF5" />
        <Rect x="116" y="138" width="40" height="24" rx="2" fill="#E8FBFF" />

        {/* Medical Cross Badge */}
        <Circle cx="136" cy="108" r="14" fill="#FFFFFF" />
        <Circle cx="136" cy="108" r="11" fill="#D5F6D8" />
        <Rect x="133.5" y="101" width="5" height="14" rx="1.5" fill="#3FA847" />
        <Rect x="129" y="105.5" width="14" height="5" rx="1.5" fill="#3FA847" />

        {/* Front Right Wellness Shop */}
        <Rect x="168" y="116" width="152" height="54" rx="3" fill="#FFBE94" />
        <Rect x="166" y="110" width="156" height="10" rx="2" fill="#E87C44" />
        {/* Terracotta Awning */}
        <Path d="M164 120H324L328 134H160L164 120Z" fill="#EA6B35" />
        <Rect x="176" y="120" width="11" height="14" fill="#FFF3E8" />
        <Rect x="198" y="120" width="11" height="14" fill="#FFF3E8" />
        <Rect x="220" y="120" width="11" height="14" fill="#FFF3E8" />
        <Rect x="242" y="120" width="11" height="14" fill="#FFF3E8" />
        <Rect x="264" y="120" width="11" height="14" fill="#FFF3E8" />
        <Rect x="286" y="120" width="11" height="14" fill="#FFF3E8" />
        <Rect x="308" y="120" width="11" height="14" fill="#FFF3E8" />
        {/* Shop Windows & Door */}
        <Rect x="180" y="138" width="44" height="32" rx="2" fill="#BCEBFA" />
        <Rect x="234" y="138" width="24" height="32" rx="2" fill="#82DDF5" />
        <Rect x="268" y="138" width="40" height="24" rx="2" fill="#BCEBFA" />

        {/* Floating Map Pin with Capsule Icon */}
        <Path
          d="M262 56C251 56 242 65 242 76C242 90 262 104 262 104C262 104 282 90 282 76C282 65 273 56 262 56Z"
          fill="#009DE0"
        />
        <Circle cx="262" cy="75" r="12" fill="#FFFFFF" />
        {/* Pill capsule inside pin */}
        <Rect x="255" y="71.5" width="14" height="7" rx="3.5" fill="#16A34A" />
        <Rect x="262" y="71.5" width="7" height="7" rx="3.5" fill="#86EFAC" />

        {/* Small Trees */}
        <Rect x="31" y="156" width="5" height="14" fill="#0B7A9E" />
        <Ellipse cx="33.5" cy="146" rx="14" ry="13" fill="#86D93B" />
        <Rect x="171" y="156" width="5" height="14" fill="#0B7A9E" />
        <Ellipse cx="173.5" cy="148" rx="11" ry="11" fill="#86D93B" />

        {/* Ground line */}
        <Rect x="10" y="169" width="320" height="2.5" rx="1.25" fill="#E4E4E7" />
      </Svg>
    </View>
  );
}
