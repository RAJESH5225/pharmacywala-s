export type LabCategoryId =
  | 'full-body'
  | 'diabetes'
  | 'heart'
  | 'blood-studies'
  | 'vitamin'
  | 'thyroid'
  | 'kidney'
  | 'liver'
  | 'womens-health'
  | 'senior-citizen'
  | 'tax-saver'
  | 'fever'
  | 'hormone'
  | 'hairfall'
  | 'dengue'
  | 'bone-joint'
  | 'allergy'
  | 'sexual-wellness';

export interface LabCategory {
  id: LabCategoryId;
  title: string;
  accentColor: string;
  tintBg: string;
  hasOfferBadge?: boolean;
}

export interface LabPackage {
  id: string;
  name: string;
  testsCountLabel: string;
  reportTime: string;
  categoryId: LabCategoryId;
  price: number;
  mrp: number;
  accentColor: string;
  tintBg: string;
}

export interface LabPriceRow {
  id: string;
  name: string;
  price: number;
  mrp: number;
  categoryId: LabCategoryId;
}

export const LAB_CATEGORIES: LabCategory[] = [
  {
    id: 'full-body',
    title: 'Full Body\nCheckup',
    accentColor: '#0B7A75',
    tintBg: '#E7F6F5',
    hasOfferBadge: true,
  },
  {
    id: 'diabetes',
    title: 'Diabetes',
    accentColor: '#0284C7',
    tintBg: '#EBF7FE',
    hasOfferBadge: true,
  },
  {
    id: 'heart',
    title: 'Heart',
    accentColor: '#E11D48',
    tintBg: '#FDEEF2',
    hasOfferBadge: true,
  },
  {
    id: 'blood-studies',
    title: 'Blood\nStudies',
    accentColor: '#EA580C',
    tintBg: '#FFF4E8',
    hasOfferBadge: true,
  },
  {
    id: 'vitamin',
    title: 'Vitamin',
    accentColor: '#CA8A04',
    tintBg: '#FEF9E7',
    hasOfferBadge: true,
  },
  {
    id: 'thyroid',
    title: 'Thyroid',
    accentColor: '#7C3AED',
    tintBg: '#F4EFFD',
    hasOfferBadge: true,
  },
  {
    id: 'kidney',
    title: 'Kidney',
    accentColor: '#0D9488',
    tintBg: '#EAF9F2',
    hasOfferBadge: true,
  },
  {
    id: 'liver',
    title: 'Liver',
    accentColor: '#D97706',
    tintBg: '#FEF2EA',
    hasOfferBadge: true,
  },
  {
    id: 'womens-health',
    title: "Women's\nHealth",
    accentColor: '#DB2777',
    tintBg: '#FDF0F6',
    hasOfferBadge: true,
  },
  {
    id: 'senior-citizen',
    title: 'Senior\nCitizen',
    accentColor: '#4F46E5',
    tintBg: '#EEF2FF',
    hasOfferBadge: true,
  },
  {
    id: 'tax-saver',
    title: 'Tax Saver',
    accentColor: '#16A34A',
    tintBg: '#ECFDF3',
    hasOfferBadge: true,
  },
  {
    id: 'fever',
    title: 'Fever',
    accentColor: '#DC2626',
    tintBg: '#FEF2F2',
    hasOfferBadge: true,
  },
  {
    id: 'hormone',
    title: 'Hormone\nScreening',
    accentColor: '#9333EA',
    tintBg: '#F7ECFC',
    hasOfferBadge: true,
  },
  {
    id: 'hairfall',
    title: 'Hairfall',
    accentColor: '#B45309',
    tintBg: '#FFFBEB',
    hasOfferBadge: true,
  },
  {
    id: 'dengue',
    title: 'Dengue',
    accentColor: '#E11D48',
    tintBg: '#FFF1F2',
  },
  {
    id: 'bone-joint',
    title: 'Bone and\nJoint',
    accentColor: '#0369A1',
    tintBg: '#F0F9FF',
  },
  {
    id: 'allergy',
    title: 'Allergy',
    accentColor: '#059669',
    tintBg: '#ECFDF5',
  },
  {
    id: 'sexual-wellness',
    title: 'Sexual\nWellness',
    accentColor: '#BE185D',
    tintBg: '#FDF2F8',
  },
];

export const TOP_BOOKED_TESTS: LabPackage[] = [
  {
    id: 'lab-cbc',
    name: 'CBC Test (Complete Blood Count)',
    testsCountLabel: '30 Tests Included',
    reportTime: 'Reports in 6 hrs',
    categoryId: 'blood-studies',
    price: 339,
    mrp: 848,
    accentColor: '#0B7A75',
    tintBg: '#E7F6F5',
  },
  {
    id: 'lab-full-body',
    name: 'Full Body Comprehensive Checkup',
    testsCountLabel: '78 Tests Included',
    reportTime: 'Reports in 12 hrs',
    categoryId: 'full-body',
    price: 1299,
    mrp: 2999,
    accentColor: '#7C3AED',
    tintBg: '#F4EFFD',
  },
  {
    id: 'lab-thyroid',
    name: 'Thyroid Profile Total (T3, T4, TSH)',
    testsCountLabel: '3 Tests Included',
    reportTime: 'Reports in 8 hrs',
    categoryId: 'thyroid',
    price: 399,
    mrp: 750,
    accentColor: '#0284C7',
    tintBg: '#EBF7FE',
  },
  {
    id: 'lab-lipid',
    name: 'Lipid Profile & Heart Risk Screen',
    testsCountLabel: '8 Tests Included',
    reportTime: 'Reports in 10 hrs',
    categoryId: 'heart',
    price: 449,
    mrp: 900,
    accentColor: '#E11D48',
    tintBg: '#FDEEF2',
  },
  {
    id: 'lab-vitamin-combo',
    name: 'Vitamin D & B12 Essential Combo',
    testsCountLabel: '2 Tests Included',
    reportTime: 'Reports in 12 hrs',
    categoryId: 'vitamin',
    price: 799,
    mrp: 1650,
    accentColor: '#CA8A04',
    tintBg: '#FEF9E7',
  },
  {
    id: 'lab-kidney-kft',
    name: 'Kidney Function Test (KFT)',
    testsCountLabel: '11 Tests Included',
    reportTime: 'Reports in 8 hrs',
    categoryId: 'kidney',
    price: 499,
    mrp: 980,
    accentColor: '#0D9488',
    tintBg: '#EAF9F2',
  },
  {
    id: 'lab-liver-lft',
    name: 'Liver Function Test (LFT)',
    testsCountLabel: '12 Tests Included',
    reportTime: 'Reports in 8 hrs',
    categoryId: 'liver',
    price: 479,
    mrp: 950,
    accentColor: '#D97706',
    tintBg: '#FEF2EA',
  },
  {
    id: 'lab-diabetes-hba1c',
    name: 'Diabetes Screening (HbA1c + FBS)',
    testsCountLabel: '2 Tests Included',
    reportTime: 'Reports in 6 hrs',
    categoryId: 'diabetes',
    price: 499,
    mrp: 890,
    accentColor: '#0284C7',
    tintBg: '#EBF7FE',
  },
];

export const LAB_PRICE_ROWS: LabPriceRow[] = [
  {
    id: 'price-hba1c',
    name: 'HbA1c Test (Hemoglobin A1c)',
    price: 479,
    mrp: 650,
    categoryId: 'diabetes',
  },
  {
    id: 'price-cholesterol',
    name: 'Cholesterol Test',
    price: 119,
    mrp: 180,
    categoryId: 'heart',
  },
  {
    id: 'price-urine-routine',
    name: 'Urine Routine Test',
    price: 139,
    mrp: 200,
    categoryId: 'kidney',
  },
  {
    id: 'price-fbs',
    name: 'FBS (Fasting Blood Sugar) Test',
    price: 79,
    mrp: 120,
    categoryId: 'diabetes',
  },
  {
    id: 'price-rbs',
    name: 'RBS (Random Blood Sugar) Test',
    price: 69,
    mrp: 110,
    categoryId: 'diabetes',
  },
  {
    id: 'price-creatinine',
    name: 'Creatinine Test',
    price: 139,
    mrp: 210,
    categoryId: 'kidney',
  },
  {
    id: 'price-crp',
    name: 'CRP Test (C - Reactive Protein)',
    price: 439,
    mrp: 580,
    categoryId: 'fever',
  },
  {
    id: 'price-urine-culture',
    name: 'Urine Culture Test',
    price: 529,
    mrp: 700,
    categoryId: 'kidney',
  },
  {
    id: 'price-ptinr',
    name: 'PT INR Test (Prothrombin Time)',
    price: 409,
    mrp: 540,
    categoryId: 'blood-studies',
  },
  {
    id: 'price-esr',
    name: 'ESR Test (Erythrocyte Sedimentation Rate)',
    price: 129,
    mrp: 180,
    categoryId: 'blood-studies',
  },
  {
    id: 'price-beta-hcg',
    name: 'Beta HCG Test',
    price: 699,
    mrp: 900,
    categoryId: 'womens-health',
  },
  {
    id: 'price-uric-acid',
    name: 'Uric Acid Test',
    price: 149,
    mrp: 210,
    categoryId: 'bone-joint',
  },
  {
    id: 'price-electrolytes',
    name: 'Electrolytes Test',
    price: 429,
    mrp: 560,
    categoryId: 'kidney',
  },
  {
    id: 'price-urea-creatinine',
    name: 'Urea Creatinine Test',
    price: 239,
    mrp: 320,
    categoryId: 'kidney',
  },
];
