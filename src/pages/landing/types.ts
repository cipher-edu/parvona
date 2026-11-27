import { Nanny } from '../../api/types';
import { SKILL_LABELS, formatHourlyRate, formatExperience } from '../../api/nannies';
import { primaryCategory, type ServiceCategory } from '../../config/services';

/** Interfeys uchun qulay ko'rinishdagi xizmat ko'rsatuvchi (API → UI adapteri) */
export interface DisplayNanny {
  id:             string;          // profil UUID (URL: /provider/:id)
  apiId:          string;
  nannyUserId:    string;          // bron yaratishda ishlatiladi
  name:           string;
  age:            number | null;
  experience:     string;
  experienceYears: number;
  rating:         number;
  reviews:        number;
  hourlyRate:     string;
  hourlyRateNum:  number;
  imageUrl:       string | null;
  videoUrl:       string | null;
  bio:            string;
  skills:         string[];        // o'zbekcha nomlar
  skillCodes:     string[];
  coordinates:    [number, number] | null;
  locationName:   string;
  isVerified:     boolean;
  isPro:          boolean;
  category:       ServiceCategory | null;
}

export function nannyFromApi(n: Nanny): DisplayNanny {
  const codes = (n.skills as string[]) ?? [];
  return {
    id:              n.id,
    apiId:           n.id,
    nannyUserId:     n.user.id,
    name:            n.user.name,
    age:             n.age ?? null,
    experience:      formatExperience(n.experience),
    experienceYears: n.experience,
    rating:          parseFloat(n.rating) || 0,
    reviews:         n.reviews_count,
    hourlyRate:      formatHourlyRate(n.hourly_rate),
    hourlyRateNum:   n.hourly_rate,
    imageUrl:        n.user.photo || null,
    videoUrl:        n.video || null,
    bio:             n.bio || '',
    skills:          codes.map(s => SKILL_LABELS[s] || s),
    skillCodes:      codes,
    coordinates:     n.latitude && n.longitude ? [n.latitude, n.longitude] : null,
    locationName:    n.location_name,
    isVerified:      n.is_verified,
    isPro:           n.is_pro,
    category:        primaryCategory(codes),
  };
}

export const PAGE_SIZE = 9;
