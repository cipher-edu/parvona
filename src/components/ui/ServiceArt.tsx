import { NEUTRAL_TONE, type ServiceCategory } from '../../config/services';

type Tone = ServiceCategory['tone'];

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  'enaga':       { src: '/images/services/enaga.jpg',       alt: "Bolalar parvarishi va enaga xizmati" },
  'uy-tozalash': { src: '/images/services/uy-tozalash.jpg', alt: "Ozoda va shinam uy tozalash xizmati" },
  'qariyalar':   { src: '/images/services/qariyalar.jpg',   alt: "Keksalar va yaqinlar parvarishi" },
  'oshpaz':      { src: '/images/services/oshpaz.jpg',      alt: "Uy sharoitida mazali taomlar tayyorlash" },
  'kir-yuvish':  { src: '/images/services/kir-yuvish.jpg',  alt: "Kiyim yuvish va dazmollash xizmati" },
  'repetitor':   { src: '/images/services/repetitor.jpg',   alt: "Maktabga tayyorlov va repetitorlik" },
};

interface ArtProps {
  slug?: string | null;
  tone?: Tone;
  className?: string;
  /** Ekran o'qish dasturlari uchun; bo'sh bo'lsa dekorativ hisoblanadi */
  label?: string;
}

/**
 * Xizmat yo'nalishlari uchun yagona uslubdagi editorial suratlar.
 * Noma'lum slug bo'lsa mayin gradientli fon ko'rsatiladi (qo'pol SVG chizilmaydi).
 */
export function ServiceArt({ slug, tone, className = 'w-full h-full', label }: ArtProps) {
  const t = tone ?? NEUTRAL_TONE;
  const asset = slug ? SERVICE_IMAGES[slug] : undefined;

  if (asset) {
    return (
      <img
        src={asset.src}
        alt={label ?? asset.alt}
        loading="lazy"
        decoding="async"
        aria-hidden={label ? undefined : true}
        className={`object-cover select-none ${className}`}
        style={{ backgroundColor: t.bg }}
      />
    );
  }

  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      style={{
        background: `radial-gradient(circle at 22% 18%, ${t.soft}55, transparent 60%), linear-gradient(135deg, ${t.bg}, #f8fafc)`,
      }}
    />
  );
}
