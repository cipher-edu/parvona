import { Nanny } from '../../api/types';
import { SKILL_LABELS, formatHourlyRate } from '../../api/nannies';

export const MOCK_NANNIES = [
  {
    id: '1',
    name: 'Aziza Karimova',
    age: 28,
    experience: '5 yil',
    rating: 4.9,
    reviews: 124,
    hourlyRate: '40 000 so\'m',
    imageUrl: 'https://i.pravatar.cc/300?img=5',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    bio: 'Assalomu alaykum! Men Aziza, 5 yillik tajribaga ega enagaman. Bolalar psixologiyasi bo\'yicha maxsus kurslarni tamomlaganman. Farzandingiz bilan nafaqat vaqt o\'tkazaman, balki ularning intellektual rivojlanishiga ham yordam beraman.',
    skills: ['Chaqaloqlar parvarishi', 'Maktabga tayyorlov', 'Ingliz tili', 'Birinchi yordam'],
    coordinates: [40.0844, 65.3792] as [number, number],
    locationName: 'Navoiy shahri va Karmana tumani',
    badges: [{ label: 'Eng sabrli', icon: 'heart', count: 45 }, { label: 'Kreativ', icon: 'palette', count: 32 }],
    reviewsList: [
      { author: 'Madina T.', rating: 5, date: '2 kun oldin', text: 'Aziza juda mehribon va sabrli. Farzandim u bilan vaqt o\'tkazishni yaxshi ko\'radi.', badges: ['Eng sabrli'] },
      { author: 'Rustam K.', rating: 5, date: '1 hafta oldin', text: 'Ingliz tilini o\'rgatishda kreativ yondashadi. Rahmat!', badges: ['Kreativ'] }
    ]
  },
  {
    id: '2',
    name: 'Dilnoza Rahmatova',
    age: 34,
    experience: '8 yil',
    rating: 5.0,
    reviews: 210,
    hourlyRate: '50 000 so\'m',
    imageUrl: 'https://i.pravatar.cc/300?img=9',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    bio: 'Tibbiy ma\'lumotga ega mutaxassisman. Qariyalar va alohida ehtiyojli insonlar bilan ishlash bo\'yicha katta tajribam bor. Mas\'uliyatli va mehribonman.',
    skills: ['Tibbiy parvarish', 'Qariyalar parvarishi', 'Maxsus ehtiyojlilar', 'Massaj'],
    coordinates: [41.2995, 69.2401] as [number, number],
    locationName: 'Toshkent shahri',
    badges: [{ label: 'Tozalikka e\'tiborli', icon: 'sparkles', count: 89 }, { label: 'Eng sabrli', icon: 'heart', count: 64 }],
    reviewsList: [
      { author: 'Nigora A.', rating: 5, date: '3 kun oldin', text: 'Juda toza va ozoda ishlaydi. Tibbiy bilimlari borligi bizga xotirjamlik beradi.', badges: ['Tozalikka e\'tiborli'] }
    ]
  },
  {
    id: '3',
    name: 'Malika Usmonova',
    age: 24,
    experience: '2 yil',
    rating: 4.8,
    reviews: 45,
    hourlyRate: '35 000 so\'m',
    imageUrl: 'https://i.pravatar.cc/300?img=1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    bio: 'Bolalarni juda yaxshi ko\'raman. Ularga san\'at, rasm chizish va qiziqarli o\'yinlar orqali dunyoni anglashga yordam beraman. Energiya va mehrga to\'laman!',
    skills: ['Faol o\'yinlar', 'San\'at va ijod', 'Maktab yoshidagi bolalar', 'Uy vazifalari'],
    coordinates: [39.6270, 66.9750] as [number, number],
    locationName: 'Samarqand shahri',
    badges: [{ label: 'Kreativ', icon: 'palette', count: 21 }, { label: 'Bolalar sevimlisi', icon: 'heart', count: 18 }],
    reviewsList: [
      { author: 'Zarina B.', rating: 5, date: '1 oy oldin', text: 'Bolalar bilan tez til topishadi. Turli xil qiziqarli o\'yinlar o\'ylab topadi.', badges: ['Bolalar sevimlisi', 'Kreativ'] }
    ]
  },
  {
    id: '4',
    name: 'Gulnora To\'rayeva',
    age: 42,
    experience: '12 yil',
    rating: 4.9,
    reviews: 340,
    hourlyRate: '45 000 so\'m',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    bio: 'Assalomu alaykum. Men Gulnora, Navoiy shahrida yashayman. 12 yillik tajribaga ega enagaman. Chaqaloqlar va bog\'cha yoshidagi bolalar bilan ishlashni yaxshi ko\'raman.',
    skills: ['Chaqaloqlar parvarishi', 'Maxsus parhez taomlar', 'Uyqu rejimi'],
    coordinates: [40.1030, 65.3740] as [number, number],
    locationName: 'Navoiy shahri, 10-mikrorayon',
    badges: [{ label: 'Tajribali', icon: 'award', count: 120 }, { label: 'Pazanda', icon: 'heart', count: 85 }],
    reviewsList: [
      { author: 'Sevara M.', rating: 5, date: '1 hafta oldin', text: 'Juda tajribali va mehribon ayol. Bolam u bilan tez til topishdi.', badges: ['Tajribali'] }
    ]
  },
  {
    id: '5',
    name: 'Shahnoza Aliyeva',
    age: 22,
    experience: '1.5 yil',
    rating: 4.7,
    reviews: 28,
    hourlyRate: '30 000 so\'m',
    imageUrl: 'https://i.pravatar.cc/300?img=20',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    bio: 'Talabaman, bo\'sh vaqtimda enagalik qilaman. Bolalar bilan turli xil rivojlantiruvchi o\'yinlar o\'ynashni va ularga ingliz tilini o\'rgatishni yoqtiraman.',
    skills: ['Ingliz tili', 'Rivojlantiruvchi o\'yinlar', 'Maktabga tayyorlov'],
    coordinates: [40.0980, 65.3850] as [number, number],
    locationName: 'Navoiy shahri, Markaz',
    badges: [{ label: 'Bolalar sevimlisi', icon: 'heart', count: 15 }],
    reviewsList: [
      { author: 'Lola D.', rating: 5, date: '3 kun oldin', text: 'Farzandim Shahnoza bilan ingliz tilini o\'rganishni boshladi. Natijalar yaxshi!', badges: ['Bolalar sevimlisi'] }
    ]
  }
];

// ─── API nanny → display formatiga adapter ────────────────────────────────────
export type DisplayNanny = typeof MOCK_NANNIES[0] & { apiId?: string; nannyUserId?: string; isVerified?: boolean; isPro?: boolean };

export function nannyFromApi(n: Nanny): DisplayNanny {
  const skillLabels = (n.skills as string[]).map(s => SKILL_LABELS[s] || s);
  return {
    id: n.id,
    apiId: n.id,
    nannyUserId: n.user.id,
    name: n.user.name,
    age: n.age,
    experience: `${n.experience} yil`,
    rating: parseFloat(n.rating),
    reviews: n.reviews_count,
    hourlyRate: formatHourlyRate(n.hourly_rate),
    imageUrl: n.user.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(n.user.name)}&background=7c3aed&color=fff`,
    videoUrl: n.video || null,
    bio: n.bio || '',
    skills: skillLabels,
    coordinates: (n.latitude && n.longitude) ? [n.latitude, n.longitude] as [number, number] : null as unknown as [number, number],
    locationName: n.location_name,
    badges: [],
    reviewsList: [],
    isVerified: n.is_verified,
    isPro: n.is_pro,
  };
}

// ─── Super filter konstantalar ───────────────────────────────────────────────

export const PAGE_SIZE = 9;

export interface NannyFilterState {
  search:     string;
  skill:      string;
  minRate:    string;
  maxRate:    string;
  minRating:  number;
  minExp:     number;
  isVerified: boolean;
  ordering:   string;
  lat:        number | null;
  lon:        number | null;
  radiusKm:   number;
}

export const DEFAULT_FILTER: NannyFilterState = {
  search: '', skill: '', minRate: '', maxRate: '',
  minRating: 0, minExp: 0, isVerified: false, ordering: '-rating',
  lat: null, lon: null, radiusKm: 10,
};

export interface BookingFormState {
  start_date: string;
  end_date: string;
  hours_per_day: number;
  address: string;
  notes: string;
  is_trial: boolean;
}

export const DEFAULT_BOOKING_FORM: BookingFormState = {
  start_date: '', end_date: '', hours_per_day: 4, address: '', notes: '', is_trial: false,
};
