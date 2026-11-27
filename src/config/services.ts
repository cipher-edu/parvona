import { Baby, Sparkles, HeartPulse, ChefHat, Shirt, GraduationCap, type LucideIcon } from 'lucide-react';

/**
 * Xizmat kategoriyalari.
 *
 * Hozircha backendda alohida ServiceCategory modeli yo'q — har bir kategoriya
 * `skills` (NannySkill kodlari) orqali xizmat ko'rsatuvchi profiliga bog'lanadi.
 * Keyingi bosqichda bu ro'yxat backenddagi ServiceCategory ga ko'chiriladi.
 */
export interface ServiceCategory {
  slug:        string;
  label:       string;
  short:       string;
  description: string;
  icon:        LucideIcon;
  /** Backend ko'nikma kodi (qidiruvdagi `skill` parametri) */
  skill:       string;
  /** Narx qanday hisoblanishi (hozircha hammasi soatiga) */
  unit:        string;
  /** Uyg'un rang juftligi: fon, o'rta ton, matn/belgi. Barchasi bir xil to'yinganlikda. */
  tone:        { bg: string; soft: string; ink: string };
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'enaga',
    label: 'Enaga',
    short: 'Bolalar parvarishi',
    description: "Chaqaloqdan maktab yoshigacha: o'yin, ovqatlantirish va kundalik uyqu tartibi.",
    icon: Baby,
    skill: 'infant_care',
    unit: 'soat',
    tone: { bg: '#f5e4d7', soft: '#e5b89a', ink: '#854629' },
  },
  {
    slug: 'uy-tozalash',
    label: 'Uy tozalash',
    short: 'Kundalik va bosh tozalash',
    description: "Xonadon, ofis va ta'mirdan keyingi tozalash. Asbob-uskunasi bilan.",
    icon: Sparkles,
    skill: 'cleaning',
    unit: 'soat',
    tone: { bg: '#d9ece7', soft: '#96cbc0', ink: '#1a6458' },
  },
  {
    slug: 'qariyalar',
    label: 'Qariyalar parvarishi',
    short: 'Hamshira va hamroh',
    description: "Keksalar va bemorlar uchun kunduzgi parvarish, dori-darmon nazorati.",
    icon: HeartPulse,
    skill: 'elder_care',
    unit: 'soat',
    tone: { bg: '#ede9fe', soft: '#c4b5fd', ink: '#5b21b6' },
  },
  {
    slug: 'oshpaz',
    label: 'Oshpaz',
    short: 'Uy ovqati',
    description: "Kundalik taomlar, maxsus parhez va tantanalar uchun ovqat tayyorlash.",
    icon: ChefHat,
    skill: 'cooking',
    unit: 'soat',
    tone: { bg: '#f4e8c9', soft: '#dfc074', ink: '#7e5a12' },
  },
  {
    slug: 'kir-yuvish',
    label: 'Kir yuvish va dazmol',
    short: 'Kiyim parvarishi',
    description: "Kir yuvish, dazmollash va shkafni tartibga keltirish.",
    icon: Shirt,
    skill: 'laundry',
    unit: 'soat',
    tone: { bg: '#dfe8ef', soft: '#a6c0d6', ink: '#2e577c' },
  },
  {
    slug: 'repetitor',
    label: 'Repetitor',
    short: "Maktabga tayyorlov va tillar",
    description: "Bolalar uchun darsga tayyorlov, ingliz tili va uy vazifalari.",
    icon: GraduationCap,
    skill: 'tutoring',
    unit: 'soat',
    tone: { bg: '#f0dee2', soft: '#d9a7b3', ink: '#80374c' },
  },
];

export const SKILL_TO_CATEGORY: Record<string, ServiceCategory> = Object.fromEntries(
  SERVICE_CATEGORIES.map(c => [c.skill, c]),
);

/** Profilning asosiy kategoriyasi: birinchi mos ko'nikma bo'yicha */
export function primaryCategory(skills: string[]): ServiceCategory | null {
  for (const s of skills) {
    if (SKILL_TO_CATEGORY[s]) return SKILL_TO_CATEGORY[s];
  }
  return null;
}

/** Foydalanuvchiga "Enaga" deb yozish o'rniga umumiy so'z */
export const PROVIDER_WORD = 'Xizmat ko\'rsatuvchi';

/** Kategoriyasiz profillar uchun neytral (brend) ton */
export const NEUTRAL_TONE = { bg: '#ede9fe', soft: '#c4b5fd', ink: '#6d28d9' };
