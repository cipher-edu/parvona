import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, BadgeCheck, FileCheck2, MapPin, Search, ShieldCheck, Star, Video } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../config/services';
import { ServiceArt } from '../../components/ui/ServiceArt';
import type { DisplayNanny } from './types';

interface HeroProps {
  providerCount: number;
  featuredProviders: DisplayNanny[];
  onSearch: (service: string, query: string) => void;
  onBecomeProvider: () => void;
}

const SHOWCASE_SLUGS = ['enaga', 'uy-tozalash', 'qariyalar', 'oshpaz'] as const;

export function Hero({ providerCount, featuredProviders, onSearch, onBecomeProvider }: HeroProps) {
  const [service, setService] = useState('');
  const [query, setQuery] = useState('');
  const [activeSlug, setActiveSlug] = useState<string>('enaga');
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const badgeTopY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const badgeBotY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(service, query.trim());
  };

  const activeCategory = SERVICE_CATEGORIES.find(c => c.slug === activeSlug) ?? SERVICE_CATEGORIES[0];
  const topProvider = featuredProviders[0] ?? null;

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      {/* Mayin qirollik binafsha + iliq qahrabo atmosfera nuri */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(62rem 36rem at 86% -6%, rgba(221, 214, 254, 0.78), transparent 62%), radial-gradient(40rem 28rem at 4% 94%, rgba(245, 158, 11, 0.09), transparent 60%)',
        }}
        aria-hidden
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24 grid lg:grid-cols-[1.06fr_0.94fr] gap-12 lg:gap-14 items-center">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-800 bg-brand-100/90 border border-brand-200/90 rounded-full px-3.5 py-1.5 mb-5"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-700" strokeWidth={2} aria-hidden />
            Navoiy viloyatida ishga tushdi
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            className="text-[2.45rem] sm:text-5xl lg:text-[3.85rem] font-extrabold tracking-[-0.035em] leading-[1.03] text-slate-900"
          >
            Oila a'zolaringiz uchun{' '}
            <span className="text-brand-700">ishonchli parvarish</span> va yordam
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch]"
          >
            Enaga, uy tozalash, qariyalar parvarishi, oshpaz va repetitor. Profil, video-intervyu va sharhlarni ko'rib chiqib, o'zingizga mos mutaxassisni tanlang.
          </motion.p>

          {/* Double-Bezel qidiruv kapsulasi */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            className="mt-8 p-1.5 rounded-[1.6rem] bg-brand-900/[0.05] ring-1 ring-brand-900/10 max-w-2xl"
          >
            <form
              onSubmit={submit}
              className="bg-white rounded-[calc(1.6rem-0.375rem)] p-1.5 shadow-brand-md flex flex-col sm:flex-row sm:items-center gap-1.5"
              role="search"
              aria-label="Xizmat ko'rsatuvchi qidirish"
            >
              <div className="flex-1 min-w-0">
                <label htmlFor="hero-service" className="sr-only">Xizmat turi</label>
                <select
                  id="hero-service"
                  value={service}
                  onChange={e => setService(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-slate-50 hover:bg-slate-100/80 text-[15px] font-medium text-slate-800 border-0 focus:ring-2 focus:ring-brand-600 cursor-pointer transition-colors"
                >
                  <option value="">Barcha xizmatlar</option>
                  {SERVICE_CATEGORIES.map(c => (
                    <option key={c.slug} value={c.slug}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div className="hidden sm:block w-px h-7 bg-slate-200 shrink-0" aria-hidden />
              <div className="flex-1 min-w-0">
                <label htmlFor="hero-q" className="sr-only">Ism yoki hudud</label>
                <input
                  id="hero-q"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Ism yoki mahalla"
                  className="w-full h-12 px-4 rounded-xl bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-[15px] text-slate-900 placeholder:text-slate-500 border-0 focus:ring-2 focus:ring-brand-600 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="h-12 px-6 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-200 shrink-0 whitespace-nowrap"
              >
                <Search className="w-4 h-4" strokeWidth={2} aria-hidden />
                Qidirish
              </button>
            </form>
          </motion.div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
              <li className="inline-flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-brand-700 shrink-0" strokeWidth={1.75} aria-hidden />
                Hujjat tekshiruvi
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Video className="w-4 h-4 text-brand-700 shrink-0" strokeWidth={1.75} aria-hidden />
                Video-intervyu
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-700 shrink-0" strokeWidth={1.75} aria-hidden />
                Sinov 50% arzon
              </li>
            </ul>

            <button
              type="button"
              onClick={onBecomeProvider}
              className="text-sm font-semibold text-brand-700 hover:text-brand-900 inline-flex items-center gap-1 transition-colors"
            >
              G'amxo'r sifatida qo'shilish <ArrowUpRight className="w-4 h-4" aria-hidden />
            </button>
          </div>
        </div>

        {/* O'ng tomon: Z-o'qli Editorial Mozaika + Jonli Vitrina + Scroll Parallax */}
        <motion.div
          style={reduce ? undefined : { y: showcaseY }}
          initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.16, duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
          className="relative hidden lg:block py-4"
        >
          {/* Asosiy Double-Bezel Editorial Surat Ramkasi */}
          <div className="p-2.5 rounded-[2.5rem] bg-brand-900/[0.05] ring-1 ring-brand-900/10 shadow-brand-lg">
            <div className="rounded-[calc(2.5rem-0.625rem)] bg-white overflow-hidden border border-slate-200/80">
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.slug}
                    initial={reduce ? false : { opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                    className="w-full h-full"
                  >
                    <ServiceArt slug={activeCategory.slug} tone={activeCategory.tone} className="w-full h-full" />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interaktiv xizmat tanlagich paneli */}
              <div className="p-4 bg-white border-t border-slate-100">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-lg font-extrabold text-slate-900 leading-tight">
                      {activeCategory.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{activeCategory.short}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSearch(activeCategory.slug, '')}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-50 hover:bg-brand-100 text-brand-800 px-3 py-1.5 text-xs font-semibold transition-colors shrink-0"
                  >
                    Ko'rish <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {SHOWCASE_SLUGS.map(slug => {
                    const c = SERVICE_CATEGORIES.find(x => x.slug === slug)!;
                    const Icon = c.icon;
                    const isActive = slug === activeSlug;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => setActiveSlug(slug)}
                        className={[
                          'py-2 px-2 rounded-xl text-[11px] font-semibold border transition-all flex items-center justify-center gap-1.5 truncate',
                          isActive
                            ? 'bg-brand-700 border-brand-700 text-white shadow-brand-sm'
                            : 'bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-brand-50 hover:text-brand-800',
                        ].join(' ')}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
                        <span className="truncate">{c.label.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Yuqori suzuvchi kafolat kartasi (parallax) */}
          <motion.div
            style={reduce ? undefined : { y: badgeTopY }}
            className="pointer-events-none absolute -top-3 -left-8 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-brand-md border border-slate-200/85 flex items-center gap-3"
            aria-hidden
          >
            <span className="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-[11px] text-slate-500 font-semibold leading-none">
                {providerCount > 0 ? `${providerCount} ta profil` : 'Hujjat va video'}
              </p>
              <p className="text-xs font-extrabold text-slate-900 mt-1">Tekshirilgan mutaxassislar</p>
            </div>
          </motion.div>

          {/* Pastki o'ng: jonli mutaxassis spotlight yoki sinov kafolati */}
          <motion.div
            style={reduce ? undefined : { y: badgeBotY }}
            className="absolute -bottom-5 -right-5 max-w-[17rem] bg-white/95 backdrop-blur-md rounded-2xl shadow-brand-lg border border-slate-200/85 p-3"
          >
            {topProvider ? (
              <Link to={`/provider/${topProvider.id}`} className="flex items-center gap-3 group">
                <div className="w-11 h-11 rounded-xl overflow-hidden bg-brand-50 shrink-0">
                  {topProvider.imageUrl ? (
                    <img src={topProvider.imageUrl} alt={topProvider.name} className="w-full h-full object-cover" />
                  ) : (
                    <ServiceArt slug={topProvider.category?.slug} tone={topProvider.category?.tone} className="w-full h-full" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-900 truncate flex items-center gap-1">
                    {topProvider.name}
                    {topProvider.isVerified && <BadgeCheck className="w-3.5 h-3.5 text-brand-600 shrink-0" />}
                  </p>
                  <div className="flex items-center gap-2 text-[11px] mt-0.5">
                    <span className="inline-flex items-center gap-0.5 font-bold text-slate-700">
                      <Star className="w-3 h-3 text-sun-500 fill-sun-400" />
                      {topProvider.reviews > 0 ? topProvider.rating.toFixed(1) : 'Yangi'}
                    </span>
                    <span className="font-mono font-bold text-brand-700">{topProvider.hourlyRate}</span>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="flex items-center gap-2.5 pr-1">
                <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                </span>
                <div>
                  <p className="text-[11px] text-slate-500 font-semibold leading-none">1 soatlik sinov</p>
                  <p className="text-xs font-extrabold text-slate-900 mt-1">50% chegirma bilan</p>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#xizmatlar"
        className="sr-only focus:not-sr-only focus:absolute focus:bottom-4 focus:left-4 bg-white rounded-xl px-3.5 py-2 text-sm font-semibold text-brand-800 shadow-brand-sm"
      >
        Xizmatlarga o'tish <ArrowRight className="inline w-4 h-4 ml-1" />
      </a>
    </section>
  );
}
