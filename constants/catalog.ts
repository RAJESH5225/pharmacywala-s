export type CareCategoryId =
  | 'fever-pain'
  | 'cold-cough'
  | 'heart-bp'
  | 'diabetes'
  | 'gut-care'
  | 'vitamins'
  | 'skin-derma'
  | 'first-aid'
  | 'womens-care'
  | 'baby-kids'
  | 'eye-ear'
  | 'devices';

export interface CareCategory {
  id: CareCategoryId;
  title: string;
  tileBg: string;
  iconBg: string;
  accentColor: string;
  badge?: string;
  badgeBg?: string;
}

export interface MedicineProduct {
  id: string;
  name: string;
  packSize: string;
  categoryId: CareCategoryId;
  price: number;
  mrp: number;
  requiresRx?: boolean;
  tintBg: string;
  accentColor: string;
}

export const CARE_CATEGORIES: CareCategory[] = [
  {
    id: 'fever-pain',
    title: 'Fever &\nPain',
    tileBg: '#FFF4E8',
    iconBg: '#FFE4C7',
    accentColor: '#D97706',
    badge: 'Essential',
    badgeBg: '#EA580C',
  },
  {
    id: 'cold-cough',
    title: 'Cold &\nCough',
    tileBg: '#EBF7FE',
    iconBg: '#D1EEFC',
    accentColor: '#0284C7',
  },
  {
    id: 'heart-bp',
    title: 'Heart &\nBP Care',
    tileBg: '#FDEEF2',
    iconBg: '#FBD7E2',
    accentColor: '#E11D48',
    badge: 'Rx Care',
    badgeBg: '#BE123C',
  },
  {
    id: 'diabetes',
    title: 'Diabetes\nCare',
    tileBg: '#EAF9F2',
    iconBg: '#CCF0DE',
    accentColor: '#0D9488',
  },
  {
    id: 'gut-care',
    title: 'Gut &\nAcidity',
    tileBg: '#FEF2EA',
    iconBg: '#FDE0CC',
    accentColor: '#EA580C',
    badge: 'Popular',
    badgeBg: '#E16539',
  },
  {
    id: 'vitamins',
    title: 'Vitamins\n& Zinc',
    tileBg: '#FEF9E7',
    iconBg: '#FCEEB8',
    accentColor: '#CA8A04',
  },
  {
    id: 'skin-derma',
    title: 'Skin &\nDerma',
    tileBg: '#F4EFFD',
    iconBg: '#E5DAFC',
    accentColor: '#7C3AED',
  },
  {
    id: 'first-aid',
    title: 'First Aid\n& Cuts',
    tileBg: '#ECFDF3',
    iconBg: '#CFF7DF',
    accentColor: '#16A34A',
  },
  {
    id: 'womens-care',
    title: "Women's\nCare",
    tileBg: '#FDF0F6',
    iconBg: '#FAD9E8',
    accentColor: '#DB2777',
  },
  {
    id: 'baby-kids',
    title: 'Baby &\nKids',
    tileBg: '#EEF6FF',
    iconBg: '#D7E9FF',
    accentColor: '#2563EB',
  },
  {
    id: 'eye-ear',
    title: 'Eye &\nEar Drops',
    tileBg: '#ECFEFF',
    iconBg: '#CEF9FC',
    accentColor: '#0891B2',
  },
  {
    id: 'devices',
    title: 'Health\nDevices',
    tileBg: '#F1F5F9',
    iconBg: '#E2E8F0',
    accentColor: '#334155',
    badge: 'New',
    badgeBg: '#009DE0',
  },
];

export const MEDICINE_PRODUCTS: MedicineProduct[] = [
  {
    id: 'dolo-650',
    name: 'Dolo 650mg Tablet',
    packSize: 'Strip of 15 tablets',
    categoryId: 'fever-pain',
    price: 30,
    mrp: 34,
    tintBg: '#FFF4E8',
    accentColor: '#D97706',
  },
  {
    id: 'pan-d',
    name: 'Pan-D Capsule PR',
    packSize: 'Strip of 15 capsules',
    categoryId: 'gut-care',
    price: 198,
    mrp: 220,
    requiresRx: true,
    tintBg: '#FEF2EA',
    accentColor: '#EA580C',
  },
  {
    id: 'ascoril-d',
    name: 'Ascoril D Plus Syrup',
    packSize: 'Bottle of 100 ml',
    categoryId: 'cold-cough',
    price: 129,
    mrp: 145,
    tintBg: '#EBF7FE',
    accentColor: '#0284C7',
  },
  {
    id: 'shelcal-500',
    name: 'Shelcal 500mg Tablet',
    packSize: 'Strip of 15 tablets',
    categoryId: 'vitamins',
    price: 132,
    mrp: 148,
    tintBg: '#FEF9E7',
    accentColor: '#CA8A04',
  },
  {
    id: 'telma-40',
    name: 'Telma 40 Tablet',
    packSize: 'Strip of 15 tablets',
    categoryId: 'heart-bp',
    price: 215,
    mrp: 240,
    requiresRx: true,
    tintBg: '#FDEEF2',
    accentColor: '#E11D48',
  },
  {
    id: 'gluconorm-g1',
    name: 'Gluconorm-G1 Tablet',
    packSize: 'Strip of 15 tablets',
    categoryId: 'diabetes',
    price: 156,
    mrp: 175,
    requiresRx: true,
    tintBg: '#EAF9F2',
    accentColor: '#0D9488',
  },
  {
    id: 'betadine-100',
    name: 'Betadine Antiseptic',
    packSize: 'Bottle of 100 ml',
    categoryId: 'first-aid',
    price: 118,
    mrp: 130,
    tintBg: '#ECFDF3',
    accentColor: '#16A34A',
  },
  {
    id: 'cetaphil-125',
    name: 'Cetaphil Gentle Cleanser',
    packSize: 'Bottle of 125 ml',
    categoryId: 'skin-derma',
    price: 349,
    mrp: 399,
    tintBg: '#F4EFFD',
    accentColor: '#7C3AED',
  },
  {
    id: 'omron-bp',
    name: 'Omron Digital BP Monitor',
    packSize: '1 Unit • HEM-7120',
    categoryId: 'devices',
    price: 1899,
    mrp: 2350,
    tintBg: '#F1F5F9',
    accentColor: '#334155',
  },
  {
    id: 'prega-news',
    name: 'Prega News Advance Kit',
    packSize: 'Pack of 1 test kit',
    categoryId: 'womens-care',
    price: 58,
    mrp: 65,
    tintBg: '#FDF0F6',
    accentColor: '#DB2777',
  },
  {
    id: 'refresh-tears',
    name: 'Refresh Tears Eye Drops',
    packSize: 'Dropper of 10 ml',
    categoryId: 'eye-ear',
    price: 142,
    mrp: 160,
    tintBg: '#ECFEFF',
    accentColor: '#0891B2',
  },
  {
    id: 'woodwards-gripe',
    name: "Woodward's Gripe Water",
    packSize: 'Bottle of 130 ml',
    categoryId: 'baby-kids',
    price: 85,
    mrp: 95,
    tintBg: '#EEF6FF',
    accentColor: '#2563EB',
  },
];
