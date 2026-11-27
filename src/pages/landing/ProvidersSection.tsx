import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Award,
  BadgeCheck,
  Banknote,
  GraduationCap,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { getNannies, SKILL_LABELS } from '../../api/nannies';
import type { NannyListParams } from '../../api/types';
import { SERVICE_CATEGORIES } from '../../config/services';
import { ServiceArt } from '../../components/ui/ServiceArt';
import { ProviderCard, ProviderCardSkeleton } from './ProviderCard';
import { nannyFromApi, PAGE_SIZE, type DisplayNanny } from './types';
import { Reveal } from './sections';

interface Props {
  service: string;                       // kategoriya slug yoki ''
  query: string;
  onChange: (next: { service?: string; query?: string }) => void;
  onTotal: (n: number) => void;
  onProvidersChange?: (items: DisplayNanny[]) => void;
}

const SORTS = [
  { value: '-rating',        label: "Reyting bo'yicha" },
  { value: 'hourly_rate',    label: 'Avval arzonlari' },
  { value: '-hourly_rate',   label: 'Avval qimmatlari' },
  { value: '-experience',    label: "Tajribasi ko'p" },
  { value: '-created_at',    label: 'Eng yangilari' },
  { value: '-reviews_count', label: "Sharhlari ko'p" },
];

const PRICE_PRESETS = [
  { label: '< 30 000',    min: '',      max: '30000' },
  { label: '30 - 50 000', min: '30000', max: '50000' },
  { label: '50 - 80 000', min: '50000', max: '80000' },
  { label: '80 000+',     min: '80000', max: ''      },
];

const EXP_OPTIONS = [
  { value: 0, label: 'Bari' },
  { value: 1, label: '1+ yil' },
  { value: 3, label: '3+ yil' },
  { value: 5, label: '5+ yil' },
];

export function ProvidersSection({ service, query, onChange, onTotal, onProvidersChange }: Props) {
  const [items, setItems]         = useState<DisplayNanny[]>([]);
  const [total, setTotal]         = useState(0);
  const [page, setPage]           = useState(1);
  const [loading, setLoading]     = useState(true);
  const [failed, setFailed]       = useState(false);

  // Kengaytirilgan filtrlar (eski enagam.uz qidiruv imkoniyatlari bilan)
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [ordering, setOrdering]       = useState('-rating');
  const [verified, setVerified]       = useState(false);
  const [minRating, setMinRating]     = useState(0);
  const [minExp, setMinExp]           = useState(0);
  const [minRate, setMinRate]         = useState('');
  const [maxRate, setMaxRate]         = useState('');
  const [skill, setSkill]             = useState('');
  const [geo, setGeo]                 = useState<{ lat: number; lon: number } | null>(null);
  const [geoLoading, setGeoLoading]   = useState(false);
  const [geoError, setGeoError]       = useState('');

  const [text, setText] = useState(query);
  const ctrl = useRef<AbortController | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => { setText(query); }, [query]);

  useEffect(() => {
    if (text === query) return;
    const t = setTimeout(() => onChange({ query: text }), 350);
    return () => clearTimeout(t);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps

  const category = SERVICE_CATEGORIES.find(c => c.slug === service);

  const activeFilterCount =
    (verified ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (minExp > 0 ? 1 : 0) +
    (minRate ? 1 : 0) +
    (maxRate ? 1 : 0) +
    (skill ? 1 : 0) +
    (geo ? 1 : 0);

  const resetAllFilters = () => {
    setVerified(false);
    setMinRating(0);
    setMinExp(0);
    setMinRate('');
    setMaxRate('');
    setSkill('');
    setGeo(null);
    setGeoError('');
    setOrdering('-rating');
    onChange({ service: '', query: '' });
  };

  const handleGeoLocate = () => {
    if (geo) { setGeo(null); setGeoError(''); return; }
    if (!navigator.geolocation) {
      setGeoError("Brauzeringiz joylashuvni qo'llab-quvvatlamaydi");
      return;
    }
    setGeoLoading(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      pos => {
        setGeo({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setGeoLoading(false);
      },
      () => {
        setGeoError('Joylashuvga ruxsat berilmadi');
        setGeoLoading(false);
      },
      { timeout: 8000 },
    );
  };

  // Filtr o'zgarsa 1-sahifadan boshlaymiz
  useEffect(() => {
    setPage(1);
  }, [service, query, ordering, verified, minRating, minExp, minRate, maxRate, skill, geo]);

  useEffect(() => {
    onProvidersChange?.(items);
  }, [items, onProvidersChange]);

  useEffect(() => {
    ctrl.current?.abort();
    const c = new AbortController();
    ctrl.current = c;
    setLoading(true);
    setFailed(false);

    const params: NannyListParams & { page_size: number } = {
      page,
      page_size: PAGE_SIZE,
      ordering,
    };
    if (query)               params.search = query;
    if (skill)               params.skill = skill;
    else if (category)       params.skill = category.skill;
    if (verified)            params.is_verified = true;
    if (minRating > 0)       params.min_rating = minRating;
    if (minExp > 0)          params.min_exp = minExp;
    if (minRate && Number(minRate) > 0) params.min_rate = Number(minRate);
    if (maxRate && Number(maxRate) > 0) params.max_rate = Number(maxRate);
    if (geo) {
      params.lat = geo.lat;
      params.lon = geo.lon;
      params.radius_km = 15;
    }

    getNannies(params as NannyListParams, c.signal)
      .then(res => {
        const mapped = (res.results || []).map(nannyFromApi);
        setItems(prev => (page === 1 ? mapped : [...prev, ...mapped]));
        setTotal(res.count || 0);
        if (!service && !query && activeFilterCount === 0) onTotal(res.count || 0);
      })
      .catch(e => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setFailed(true);
        if (page === 1) setItems([]);
      })
      .finally(() => { if (!c.signal.aborted) setLoading(false); });

    return () => c.abort();
  }, [service, query, ordering, verified, minRating, minExp, minRate, maxRate, skill, geo, page]); // eslint-disable-line react-hooks/exhaustive-deps

  const hasMore = items.length < total;

  return (
    <section id="xizmat-korsatuvchilar" className="py-20 lg:py-28 bg-white border-y border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-slate-900">
                Profilni oching, o'zingiz baholang
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[58ch]">
                Xizmat turi, narx, tajriba va hudud bo'yicha saralang. Video-intervyu va bo'sh kunlar har bir profil ichida.
              </p>
            </div>
            <p className="text-sm font-semibold text-brand-800 tabular bg-brand-50 border border-brand-200/70 px-4 py-1.5 rounded-full self-start lg:self-auto" aria-live="polite">
              {loading && page === 1 ? 'Yuklanmoqda…' : `${total} ta mutaxassis`}
            </p>
          </div>
        </Reveal>

        {/* Kategoriya tablari */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="tablist" aria-label="Xizmat turi">
            <button
              role="tab"
              aria-selected={!service}
              onClick={() => onChange({ service: '' })}
              className={`shrink-0 h-10 px-4 rounded-full text-sm font-semibold border transition-colors ${!service ? 'bg-brand-700 border-brand-700 text-white shadow-brand-sm' : 'bg-white border-slate-300 text-slate-700 hover:border-brand-300 hover:text-brand-800'}`}
            >
              Hammasi
            </button>
            {SERVICE_CATEGORIES.map(c => {
              const active = c.slug === service;
              const Icon = c.icon;
              return (
                <button
                  key={c.slug}
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChange({ service: c.slug })}
                  className={`shrink-0 h-10 px-4 rounded-full text-sm font-semibold border inline-flex items-center gap-2 transition-colors ${active ? 'bg-brand-700 border-brand-700 text-white shadow-brand-sm' : 'bg-white border-slate-300 text-slate-700 hover:border-brand-300 hover:text-brand-800'}`}
                >
                  <Icon className="w-4 h-4" aria-hidden />{c.label}
                </button>
              );
            })}
          </div>

          {/* Asosiy qidiruv va kengaytirilgan filtr tugmalari */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden />
              <label htmlFor="prov-q" className="sr-only">Ism yoki mahalla</label>
              <input
                id="prov-q"
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Ism yoki mahalla bo'yicha qidirish"
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-slate-300 bg-white text-[15px] placeholder:text-slate-400 hover:border-slate-400 focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
              />
            </div>

            <label htmlFor="prov-sort" className="sr-only">Saralash</label>
            <select
              id="prov-sort"
              value={ordering}
              onChange={e => setOrdering(e.target.value)}
              className="h-12 px-4 rounded-xl border border-slate-300 bg-white text-[15px] font-medium cursor-pointer hover:border-slate-400 focus:outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
            >
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>

            <div className="flex flex-wrap sm:flex-nowrap gap-2">
              <button
                type="button"
                aria-pressed={verified}
                onClick={() => setVerified(v => !v)}
                className={`h-12 px-4 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${verified ? 'bg-brand-50 border-brand-600 text-brand-800' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'}`}
              >
                <BadgeCheck className="w-4 h-4" aria-hidden /> Tekshirilgan
              </button>

              <button
                type="button"
                onClick={handleGeoLocate}
                disabled={geoLoading}
                aria-pressed={!!geo}
                className={`h-12 px-4 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${geo ? 'bg-brand-50 border-brand-600 text-brand-800' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'}`}
              >
                <MapPin className="w-4 h-4" aria-hidden />
                {geoLoading ? 'Aniqlanmoqda...' : geo ? 'Yaqinimda (15 km)' : 'Yaqinimdan'}
              </button>

              <button
                type="button"
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen(o => !o)}
                className={`h-12 px-4 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${filtersOpen || activeFilterCount > 0 ? 'bg-brand-700 border-brand-700 text-white' : 'bg-white border-slate-300 text-slate-700 hover:border-slate-400'}`}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden />
                Filtrlar
                {activeFilterCount > 0 && (
                  <span className="ml-0.5 w-5 h-5 rounded-full bg-white text-brand-800 text-xs font-extrabold inline-flex items-center justify-center tabular">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {geoError && (
            <p className="text-xs font-medium text-red-600" role="alert">{geoError}</p>
          )}

          {/* Kengaytirilgan filtr paneli (enagam.uz imkoniyatlari) */}
          <AnimatePresence initial={false}>
            {filtersOpen && (
              <motion.div
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={reduce ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                className="overflow-hidden"
              >
                <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-5 sm:p-6 space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Minimal reyting */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Star className="w-3.5 h-3.5" aria-hidden /> Minimal reyting
                      </p>
                      <div className="flex gap-1.5">
                        {[0, 3, 4, 5].map(r => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setMinRating(minRating === r ? 0 : r)}
                            className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${minRating === r ? 'bg-sun-400 border-sun-400 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-brand-300'}`}
                          >
                            {r === 0 ? 'Bari' : `${r}★+`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Minimal tajriba */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" aria-hidden /> Minimal tajriba
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {EXP_OPTIONS.map(o => (
                          <button
                            key={o.value}
                            type="button"
                            onClick={() => setMinExp(minExp === o.value ? 0 : o.value)}
                            className={`py-2 rounded-xl text-xs font-semibold border transition-colors ${minExp === o.value ? 'bg-brand-700 border-brand-700 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-brand-300'}`}
                          >
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Soatlik narx */}
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                        <Banknote className="w-3.5 h-3.5" aria-hidden /> Soatlik narx (so'm)
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-2.5">
                        {PRICE_PRESETS.map(p => {
                          const active = minRate === p.min && maxRate === p.max;
                          return (
                            <button
                              key={p.label}
                              type="button"
                              onClick={() => {
                                if (active) { setMinRate(''); setMaxRate(''); }
                                else { setMinRate(p.min); setMaxRate(p.max); }
                              }}
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${active ? 'bg-brand-700 border-brand-700 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-brand-300'}`}
                            >
                              {p.label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          value={minRate}
                          onChange={e => setMinRate(e.target.value)}
                          placeholder="Min narx"
                          aria-label="Minimal soatlik narx"
                          className="w-full h-9 px-3 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-600"
                        />
                        <span className="text-slate-400">-</span>
                        <input
                          type="number"
                          min={0}
                          value={maxRate}
                          onChange={e => setMaxRate(e.target.value)}
                          placeholder="Max narx"
                          aria-label="Maksimal soatlik narx"
                          className="w-full h-9 px-3 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-brand-600"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ko'nikmalar */}
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5" aria-hidden /> Ko'nikmalar bo'yicha aniq tanlash
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {Object.entries(SKILL_LABELS).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSkill(skill === key ? '' : key)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${skill === key ? 'bg-brand-700 border-brand-700 text-white' : 'bg-white border-slate-200 text-slate-700 hover:border-brand-300'}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {(activeFilterCount > 0 || service || query) && (
                    <div className="pt-2 border-t border-slate-200 flex justify-end">
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-brand-800 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden /> Barcha filtrlarni tozalash
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Natijalar */}
        <div className="mt-10">
          {loading && page === 1 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <ProviderCardSkeleton key={i} />)}
            </div>
          ) : failed && items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <p className="text-lg font-bold text-slate-900">Ro'yxatni yuklab bo'lmadi</p>
              <p className="mt-1 text-slate-600">Ulanishni tekshirib, qayta urinib ko'ring.</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-5 h-11 px-6 rounded-xl bg-brand-700 text-white font-semibold hover:bg-brand-800"
              >
                Qayta yuklash
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <div className="mx-auto w-60 aspect-[4/3] rounded-3xl overflow-hidden ring-1 ring-black/5">
                <ServiceArt slug={category?.slug} tone={category?.tone} className="w-full h-full" />
              </div>
              <p className="mt-4 text-lg font-bold text-slate-900">
                {category ? `“${category.label}” bo'yicha hozircha mutaxassis yo'q` : 'Hech narsa topilmadi'}
              </p>
              <p className="mt-1 text-slate-600 max-w-md mx-auto">
                Bu yo'nalish yangi ochilmoqda. Boshqa xizmatni tanlang yoki filtrlarni tozalang.
              </p>
              <button
                onClick={resetAllFilters}
                className="mt-5 h-11 px-6 rounded-xl border border-slate-300 bg-white font-semibold text-slate-800 hover:bg-slate-50"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map(p => <ProviderCard key={p.id} p={p} />)}
                {loading && Array.from({ length: 3 }).map((_, i) => <ProviderCardSkeleton key={`s${i}`} />)}
              </div>
              {hasMore && !loading && (
                <div className="mt-10 text-center">
                  <button
                    onClick={() => setPage(p => p + 1)}
                    className="h-12 px-8 rounded-full border border-slate-300 bg-white font-semibold text-slate-800 hover:border-brand-300 hover:bg-brand-50 active:scale-[0.98] transition-[background-color,border-color,transform]"
                  >
                    Yana ko'rsatish ({total - items.length})
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
