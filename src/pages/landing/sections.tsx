import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowUpRight,
  Star,
  FileCheck2,
  Video,
  UserCheck,
  MessageSquareText,
  Moon,
  PartyPopper,
  Zap,
  CalendarRange,
  Ticket,
  Plus,
  ShieldCheck,
  GraduationCap,
  Wallet,
  MapPin,
  HeartHandshake,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../config/services';
import type { Review } from '../../api/types';
import { Avatar } from '../../components/ui/Avatar';
import { ServiceArt } from '../../components/ui/ServiceArt';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay, ease: [0.32, 0.72, 0, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({
  eyebrow,
  title,
  lead,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      {eyebrow && (
        <p className="inline-block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-700 mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-slate-900">
        {title}
      </h2>
      {lead && <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[62ch]">{lead}</p>}
    </div>
  );
}

/* ------------------------- 1. Xizmatlar (aralash arxitekturaviy Bento) ------------------------- */

export function CategoriesSection({ onPick }: { onPick: (slug: string) => void }) {
  const spans = [
    'lg:col-span-3 lg:row-span-2',
    'lg:col-span-3',
    'lg:col-span-3',
    'lg:col-span-2',
    'lg:col-span-2',
    'lg:col-span-2',
  ];

  return (
    <section id="xizmatlar" className="py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            title="Uyingizga nima kerak bo'lsa, shu yerda"
            lead="Har bir yo'nalishda alohida mutaxassislar. Soatlik narx va tajriba profilda ochiq ko'rsatilgan."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-6 grid-flow-dense">
          {SERVICE_CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            const big = i === 0;
            const horizontal = i === 1 || i === 2;

            return (
              <Reveal key={c.slug} delay={i * 0.04} className={spans[i]}>
                <button
                  onClick={() => onPick(c.slug)}
                  className={[
                    'group h-full w-full text-left rounded-[2rem] p-1.5 transition-[transform,box-shadow] duration-300 ease-fluid hover:-translate-y-1',
                    big
                      ? 'bg-brand-900/[0.05] ring-1 ring-brand-900/10 hover:shadow-brand-lg'
                      : 'bg-slate-200/55 ring-1 ring-slate-900/5 hover:shadow-brand-md',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'h-full w-full rounded-[calc(2rem-0.375rem)] overflow-hidden border',
                      big ? 'bg-brand-50/75 border-brand-200/80 flex flex-col' : 'bg-white border-slate-200/85',
                      horizontal ? 'grid sm:grid-cols-[0.95fr_1.05fr]' : 'flex flex-col',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'relative overflow-hidden',
                        big
                          ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[17rem]'
                          : horizontal
                            ? 'aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-[11.5rem]'
                            : 'aspect-[16/9]',
                      ].join(' ')}
                    >
                      <ServiceArt
                        slug={c.slug}
                        tone={c.tone}
                        className="absolute inset-0 w-full h-full group-hover:scale-[1.05] transition-transform duration-500 ease-fluid"
                      />
                    </div>

                    <div className={`p-5 sm:p-6 flex flex-col justify-between gap-4 ${horizontal ? 'h-full' : 'mt-auto'}`}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2.5 mb-2">
                            <span
                              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                              style={{ background: c.tone.bg, color: c.tone.ink }}
                            >
                              <Icon className="w-4 h-4" strokeWidth={1.85} aria-hidden />
                            </span>
                            <h3 className={`font-[family-name:var(--font-display)] font-extrabold tracking-tight text-slate-900 ${big ? 'text-2xl' : 'text-lg'}`}>
                              {c.label}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed max-w-[40ch]">
                            {big || horizontal ? c.description : c.short}
                          </p>
                        </div>

                        <span
                          className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 ease-fluid group-hover:scale-105"
                          style={{ background: c.tone.bg, color: c.tone.ink }}
                        >
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} aria-hidden />
                        </span>
                      </div>

                      {big && (
                        <div className="pt-3 border-t border-brand-200/70 flex items-center justify-between text-xs font-semibold text-brand-800">
                          <span>Eng ko'p so'raladigan yo'nalish</span>
                          <span className="font-mono">soatbay</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- 2. Afzalliklar va Ishonch (kursor spotlight taxtasi) ------------------------- */

const TRUST_CARDS = [
  {
    icon: FileCheck2,
    badge: 'Amalda',
    title: "Hujjatlar ko'rib chiqiladi",
    text: "Mutaxassis pasport, sertifikat yoki tibbiy hujjat yuklaydi. Administrator tekshirib tasdiqlamaguncha profil chiqmaydi.",
  },
  {
    icon: Video,
    badge: 'Amalda',
    title: 'Video-intervyu',
    text: "Profilda mutaxassisning o'z videosi bor: gapirishi, muomalasi va o'zini tutishini oldindan ko'rasiz.",
  },
  {
    icon: UserCheck,
    badge: 'Amalda',
    title: 'Sinov buyurtmasi (-50%)',
    text: "Birinchi marta 1 soatlik sinov buyurtmasi 50% arzon. Tanishib ko'rib, keyin uzoq muddatga kelishasiz.",
  },
  {
    icon: MessageSquareText,
    badge: 'Amalda',
    title: 'Faqat haqiqiy sharhlar',
    text: "Sharhni faqat yakunlangan buyurtmadagi ikki tomon qoldira oladi. Reytingni sun'iy ko'tarib bo'lmaydi.",
  },
];

const ECOSYSTEM_PILLARS = [
  {
    icon: MapPin,
    title: "Mahalla va hudud bo'yicha qidiruv",
    text: "Yaqiningizdagi mutaxassislarni xarita va masofa filtri orqali toping.",
    soon: false,
  },
  {
    icon: ShieldCheck,
    title: 'Favqulodda SOS va GPS kuzatuv',
    text: "Sayr vaqtida xavfsizlik nazorati va tezkor aloqa moduli.",
    soon: true,
  },
  {
    icon: GraduationCap,
    title: 'Parvona Akademiya',
    text: "Ayollar uchun amaliy tayyorlov kurslari va maxsus sertifikatlash.",
    soon: true,
  },
  {
    icon: Wallet,
    title: "Payme, Click va Uzum integratsiyasi",
    text: "Hozir naqd yoki o'tkazma, keyingi bosqichda esa to'liq onlayn to'lov.",
    soon: true,
  },
];

function SpotlightTrustItem({ item }: { item: (typeof TRUST_CARDS)[number] }) {
  const Icon = item.icon;
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(124, 58, 237, 0.08), transparent 80%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      className="group relative bg-white p-6 sm:p-7 flex flex-col gap-4 overflow-hidden"
    >
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
          aria-hidden
        />
      )}
      <div className="relative flex items-center justify-between">
        <span className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-200/70 text-brand-700 flex items-center justify-center group-hover:bg-brand-700 group-hover:text-white transition-colors duration-300">
          <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden />
        </span>
        <span className="font-mono text-[11px] font-semibold text-brand-800 bg-brand-50 px-2.5 py-0.5 rounded-full">
          {item.badge}
        </span>
      </div>
      <div className="relative">
        <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.text}</p>
      </div>
    </div>
  );
}

export function AdvantagesSection() {
  return (
    <section id="afzalliklar" className="py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-14 items-start">
          <Reveal>
            <SectionHead
              eyebrow="Ishonch va afzalliklar"
              title="Uyingizga kirishdan oldin tekshiramiz"
              lead="Bugun amalda ishlaydigan xavfsizlik mezonlari hamda Parvona ekotizimining rivojlanish yo'nalishlari."
            />

            <div className="mt-8 space-y-3">
              {ECOSYSTEM_PILLARS.map(item => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white border border-slate-200/85 p-4 flex items-start gap-3.5 shadow-brand-sm hover:border-brand-300 transition-colors"
                  >
                    <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.85} aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                        {item.soon && (
                          <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/70">
                            Tez orada
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="p-2 rounded-[2.25rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10">
              <div className="rounded-[calc(2.25rem-0.5rem)] bg-white border border-slate-200/80 overflow-hidden grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px sm:bg-slate-200/70 shadow-brand-md">
                {TRUST_CARDS.map((t) => (
                  <SpotlightTrustItem key={t.title} item={t} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- 3. Qanday ishlaydi (scroll-chiziqli timeline) ------------------------- */

const STEPS = [
  { n: '01', title: 'Xizmatni tanlang', text: "Yo'nalish, hudud va narx bo'yicha qidiring. Profilda video-intervyu, tajriba va sharhlar bor." },
  { n: '02', title: 'Sana va manzilni yozing', text: "Profil sahifasida sana, soat va manzilni kiriting. Narxning taxminiy hisobi darhol ko'rinadi." },
  { n: '03', title: 'Mutaxassis tasdiqlaydi', text: "Buyurtma mutaxassisga boradi. Tasdiqlagach, Telegram yoki kabinetda xabar olasiz." },
  { n: '04', title: 'Xizmatdan keyin sharh', text: "Faqat yakunlangan buyurtma egasi sharh yoza oladi, shuning uchun sharhlar haqiqiy." },
];

export function HowItWorksSection({ onBecomeProvider }: { onBecomeProvider: () => void }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 78%', 'end 62%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  return (
    <section id="qanday-ishlaydi" className="py-20 lg:py-28 bg-slate-100/75 border-y border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 self-start">
          <Reveal>
            <SectionHead
              title="To'rt qadamda ishonchli buyurtma"
              lead="Ro'yxatdan o'tmasdan ham profillarni ko'rishingiz mumkin. Hisob faqat buyurtma berishda kerak bo'ladi."
            />
            <div className="mt-8 p-1.5 rounded-[1.75rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10">
              <div className="rounded-[calc(1.75rem-0.375rem)] bg-white border border-slate-200/80 p-6 shadow-brand-sm">
                <p className="font-bold text-slate-900 text-base">Ish izlayapsizmi?</p>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed max-w-[44ch]">
                  Profil yarating, hujjat va video yuklang. Tekshiruvdan o'tgach buyurtmalar kela boshlaydi.
                </p>
                <button
                  onClick={onBecomeProvider}
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-brand-50 hover:bg-brand-100 text-brand-800 pl-4 pr-1.5 py-1.5 text-sm font-semibold active:scale-[0.98] transition-[background-color,transform]"
                >
                  <span>G'amxo'r sifatida qo'shilish</span>
                  <span className="w-7 h-7 rounded-full bg-brand-700 text-white flex items-center justify-center transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <ol ref={listRef} className="relative space-y-5 pl-0 sm:pl-2">
          <div className="hidden sm:block absolute left-[2.25rem] top-10 bottom-10 w-0.5 bg-slate-200" aria-hidden />
          {!reduce && (
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
              className="hidden sm:block absolute left-[2.25rem] top-10 bottom-10 w-0.5 bg-gradient-to-b from-brand-500 to-brand-700"
              aria-hidden
            />
          )}

          {STEPS.map((s, i) => {
            const active = activeStep === i;
            return (
              <Reveal key={s.n} delay={i * 0.06}>
                <li
                  onMouseEnter={() => setActiveStep(i)}
                  className={[
                    'relative flex gap-5 sm:gap-7 rounded-3xl border p-6 sm:p-7 transition-all duration-300 ease-fluid',
                    active
                      ? 'bg-white border-brand-300 shadow-brand-md sm:translate-x-1'
                      : 'bg-white/90 border-slate-200/90 shadow-brand-sm',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'relative z-10 shrink-0 w-12 h-12 rounded-2xl font-mono text-base font-extrabold tabular flex items-center justify-center transition-colors duration-300',
                      active
                        ? 'bg-brand-700 text-white ring-4 ring-brand-100 shadow-brand-sm'
                        : 'bg-brand-50 text-brand-800 border border-brand-200',
                    ].join(' ')}
                  >
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{s.title}</h3>
                    <p className="mt-1.5 text-slate-600 leading-relaxed max-w-[56ch]">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------- 4. Narx shakllanishi (jonli interaktiv kalkulyator) ------------------------- */

const PRICE_RULES = [
  { icon: Moon,          label: 'Tungi soatlar (22:00 - 06:00)', value: '+20%', kind: 'plus' as const },
  { icon: PartyPopper,   label: 'Bayram kunlari',              value: '+30%', kind: 'plus' as const },
  { icon: Zap,           label: 'Shoshilinch (24 soat ichida)', value: '+15%', kind: 'plus' as const },
  { icon: CalendarRange, label: '7 kun va undan uzoq',         value: '-10%', kind: 'minus' as const },
  { icon: Ticket,        label: 'Sinov buyurtmasi (1 soat)',   value: '-50%', kind: 'minus' as const },
];

const SAMPLE_RATES = [40000, 50000, 70000];

export function PricingSection() {
  const [baseRate, setBaseRate] = useState(50000);
  const [mode, setMode] = useState<'trial' | 'week' | 'night'>('trial');

  const estimatedTotal =
    mode === 'trial'
      ? Math.round(baseRate * 0.5)
      : mode === 'week'
        ? Math.round(baseRate * 4 * 7 * 0.9)
        : Math.round(baseRate * 4 * 1.2);

  const modeCaption =
    mode === 'trial'
      ? '1 soatlik sinov buyurtmasi (-50%)'
      : mode === 'week'
        ? '7 kun × 4 soat/kun (-10% chegirma)'
        : '4 soatlik tungi xizmat (+20%)';

  return (
    <section id="narx" className="py-20 lg:py-28 bg-white border-b border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-center">
        <Reveal>
          <SectionHead
            title="Narx qanday shakllanadi"
            lead="Asosiy qiymat bu mutaxassisning soatlik narxi. Qo'shimcha va chegirmalar buyurtma tarkibida oldindan ochiq ko'rsatiladi."
          />

          {/* Interaktiv tezkor hisoblagich */}
          <div className="mt-8 rounded-3xl bg-brand-50/75 border border-brand-200/80 p-5 sm:p-6 max-w-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-800">
                Tezkor hisoblagich
              </span>
              <div className="inline-flex rounded-xl bg-white/90 border border-brand-200/70 p-0.5">
                {SAMPLE_RATES.map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setBaseRate(r)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold transition-colors ${baseRate === r ? 'bg-brand-700 text-white' : 'text-slate-600 hover:text-brand-800'}`}
                  >
                    {r / 1000}k
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {([
                { id: 'trial', label: 'Sinov (-50%)' },
                { id: 'week',  label: '7+ kun (-10%)' },
                { id: 'night', label: 'Tungi (+20%)' },
              ] as const).map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors ${mode === opt.id ? 'bg-white border-brand-500 text-brand-900 shadow-sm' : 'bg-white/50 border-transparent text-slate-600 hover:bg-white'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-brand-200/70 flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-slate-700">{modeCaption}</span>
              <span className="font-mono text-xl font-extrabold tabular text-brand-800 shrink-0">
                {estimatedTotal.toLocaleString('uz-UZ')} so'm
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="p-2 rounded-[2.25rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10">
            <dl className="rounded-[calc(2.25rem-0.5rem)] bg-white border border-slate-200/80 shadow-brand-md divide-y divide-slate-100 overflow-hidden">
              {PRICE_RULES.map(r => {
                const Icon = r.icon;
                const isDiscount = r.kind === 'minus';
                return (
                  <div key={r.label} className="flex items-center justify-between gap-4 px-6 py-4.5 sm:py-5">
                    <dt className="flex items-center gap-3.5 text-slate-800 font-medium text-[15px]">
                      <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.8} aria-hidden />
                      </span>
                      {r.label}
                    </dt>
                    <dd
                      className={[
                        'font-mono text-sm font-extrabold tabular px-3 py-1 rounded-full shrink-0',
                        isDiscount
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/80'
                          : 'bg-amber-50 text-amber-800 border border-amber-200/80',
                      ].join(' ')}
                    >
                      {r.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------- 5. Kelajak rejalar (scroll-chiziqli timeline) ------------------------- */

const ROADMAP = [
  {
    tag: '2026',
    year: '2026 yil (hozirgi bosqich)',
    items: [
      "Navoiy viloyatida to'liq ishga tushirish",
      'Tasdiqlangan mutaxassislar va video-intervyu bazasini kengaytirish',
      'Bolalar, qariyalar va uy xizmatlari uchun yagona standart',
    ],
  },
  {
    tag: '2027',
    year: '2027 yil',
    items: [
      "Samarqand, Buxoro, Andijon va Farg'ona hududlariga chiqish",
      "Parvona Akademiyasi orqali amaliy tayyorlov kurslarini yo'lga qo'yish",
      "Onlayn to'lovlar (Payme, Click) va kengaytirilgan xavfsizlik vositalari",
    ],
  },
  {
    tag: '2028',
    year: '2028 yil',
    items: [
      "Butun O'zbekiston bo'ylab qamrov",
      "O'zbek, rus va ingliz tillarida to'liq ko'p tilli interfeys",
      'Standartlashtirilgan sifat va sugurta kafolatlari',
    ],
  },
  {
    tag: 'Vizyon',
    year: 'Uzoq muddatli maqsad',
    items: [
      "Ayollar uchun barqaror va munosib daromad manbai yaratish",
      "Oilalarga vaqt va xotirjamlik beruvchi ishonchli hamkor bo'lish",
    ],
  },
];

export function RoadmapSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 80%', 'end 65%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 150, damping: 26 });

  return (
    <section id="kelajak" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            eyebrow="Kelajak rejalar"
            title="Bugun Navoiy, ertaga butun O'zbekiston"
            lead="Loyihamizning bosqichma-bosqich kengayish yo'li va ijtimoiy missiyasi."
            align="center"
          />
        </Reveal>

        <div ref={trackRef} className="mt-14 relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-brand-200/80 md:-translate-x-1/2" aria-hidden />
          {!reduce && (
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: 'top' }}
              className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-brand-600 md:-translate-x-1/2"
              aria-hidden
            />
          )}

          <div className="space-y-10">
            {ROADMAP.map((stage, idx) => {
              const leftSide = idx % 2 === 0;
              return (
                <Reveal key={stage.year} delay={idx * 0.06}>
                  <div className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center">
                    <span
                      className="absolute left-2 md:left-1/2 top-6 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-brand-700 ring-4 ring-slate-50 shadow-brand-sm"
                      aria-hidden
                    />
                    <div className={leftSide ? 'md:text-right md:pr-4' : 'md:col-start-2 md:pl-4'}>
                      <div className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-brand-sm hover:border-brand-300 transition-colors">
                        <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 mb-2">
                          {stage.tag}
                        </span>
                        <h3 className="text-lg font-extrabold text-slate-900">{stage.year}</h3>
                        <ul className={`mt-2.5 space-y-1.5 text-sm text-slate-600 ${leftSide ? 'md:text-right' : ''}`}>
                          {stage.items.map(item => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 max-w-4xl mx-auto rounded-3xl bg-white border border-slate-200/90 shadow-brand-sm grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 text-center">
            <div className="p-6">
              <p className="font-mono text-2xl font-extrabold tabular text-slate-900">100%</p>
              <p className="text-xs text-slate-500 mt-1">hujjati ko'rib chiqilgan profillar</p>
            </div>
            <div className="p-6">
              <p className="font-mono text-2xl font-extrabold tabular text-slate-900">-50%</p>
              <p className="text-xs text-slate-500 mt-1">birinchi sinov soati narxi</p>
            </div>
            <div className="p-6 flex flex-col items-center justify-center">
              <p className="text-lg font-extrabold text-brand-700 inline-flex items-center gap-2">
                <HeartHandshake className="w-5 h-5" aria-hidden /> Parvona
              </p>
              <p className="text-xs text-slate-500 mt-1">oilalar va mutaxassislarni bog'laydi</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------- 6. Sharhlar ------------------------- */

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHead
            title="Oilalar nima deydi"
            lead="Faqat yakunlangan buyurtmalardan keyin qoldirilgan haqiqiy fikrlar."
          />
        </Reveal>
        <div className="mt-12 columns-1 md:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
          {reviews.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.04} className="break-inside-avoid">
              <figure className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-6 shadow-brand-sm">
                <div className="flex gap-0.5 mb-3.5" aria-label={`Baho: ${r.rating} / 5`}>
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star
                      key={k}
                      className={`w-4 h-4 ${k < r.rating ? 'text-sun-500 fill-sun-400' : 'text-slate-200 fill-slate-200'}`}
                      aria-hidden
                    />
                  ))}
                </div>
                <blockquote className="text-slate-800 leading-relaxed text-[15px] max-w-[60ch]">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-slate-200/70 flex items-center gap-3">
                  <Avatar src={r.author.photo} name={r.author.name} size="md" />
                  <div className="min-w-0">
                    <span className="block text-sm font-semibold text-slate-900 truncate">{r.author.name}</span>
                    <span className="block text-xs text-slate-500">Tasdiqlangan buyurtma egasi</span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- 7. Mutaxassis bo'lish (parallax kartali CTA) ------------------------- */

export function BecomeProviderSection({ onStart }: { onStart: () => void }) {
  const wrapRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  });
  const midCardY = useTransform(scrollYProgress, [0, 1], [14, -22]);

  return (
    <section ref={wrapRef} id="mutaxassis-bolish" className="px-4 sm:px-6 lg:px-8 py-20 lg:py-24 scroll-mt-20">
      <Reveal>
        <div className="max-w-7xl mx-auto p-2 rounded-[2.5rem] bg-brand-900/[0.05] ring-1 ring-brand-900/10">
          <div className="rounded-[calc(2.5rem-0.5rem)] bg-gradient-to-br from-brand-100/90 via-brand-50 to-white border border-brand-200/80 p-8 sm:p-12 lg:p-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center relative overflow-hidden">
            <div
              className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-brand-200/50 pointer-events-none"
              aria-hidden
            />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.1] text-brand-950">
                O'z jadvalingiz bilan ishlang
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-[54ch]">
                Enaga, uy tozalovchi, hamshira yoki oshpaz bo'lsangiz, profil yarating, soatlik narxingizni o'zingiz belgilang va faqat qulay kunlarda buyurtma oling.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={onStart}
                  className="group inline-flex items-center gap-3 rounded-full bg-brand-700 hover:bg-brand-800 text-white text-base font-semibold pl-6 pr-2 py-2 active:scale-[0.98] transition-[background-color,transform] shadow-brand-md whitespace-nowrap"
                >
                  <span>Profil yaratish</span>
                  <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden />
                  </span>
                </button>
                <span className="text-sm font-medium text-brand-900/75">Ro'yxatdan o'tish bepul</span>
              </div>
            </div>

            <div className="relative grid grid-cols-3 gap-3 items-end" aria-hidden>
              {['uy-tozalash', 'oshpaz', 'enaga'].map((slug, i) => {
                const c = SERVICE_CATEGORIES.find(x => x.slug === slug)!;
                const inner = (
                  <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-brand-md ring-1 ring-black/5 bg-white">
                    <ServiceArt slug={c.slug} tone={c.tone} className="w-full h-full" />
                  </div>
                );
                if (i === 1 && !reduce) {
                  return (
                    <motion.div key={slug} style={{ y: midCardY }}>
                      {inner}
                    </motion.div>
                  );
                }
                return <div key={slug}>{inner}</div>;
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------- 8. Savollar (interaktiv accordion) ------------------------- */

const FAQ = [
  { q: "To'lov qanday amalga oshadi?", a: "Hozircha onlayn to'lov ulanmagan. Summa va to'lov usuli (naqd yoki o'tkazma) buyurtma tasdiqlangandan keyin mutaxassis bilan kelishiladi. Onlayn to'lov keyinroq qo'shiladi." },
  { q: "“Tekshirilgan” belgisi nimani anglatadi?", a: "Administrator mutaxassisning yuklagan hujjatlarini ko'rib chiqib, profilni tasdiqlagan. Bu sudlanmaganlik ma'lumotnomasini bildirmaydi. Shuning uchun sinov buyurtmasidan boshlashni tavsiya qilamiz." },
  { q: "Buyurtmani bekor qilsam bo'ladimi?", a: "Ha. Buyurtma boshlanmaguncha ota-ona ham, mutaxassis ham uni kabinetda bekor qila oladi; sababini yozing." },
  { q: "Nega ayrim profillar ro'yxatda yo'q?", a: "Ro'yxatda faqat tasdiqlangan va faol profillar ko'rinadi. Yangi mutaxassislar tekshiruvdan o'tgach qo'shiladi." },
  { q: "Xizmat ko'rsatuvchi bo'lish uchun nima kerak?", a: "Hisob ochish, profilni to'ldirish (tajriba, hudud, narx), hujjat va qisqa video yuklash. Tasdiqlash administrator tomonidan qo'lda amalga oshiriladi." },
  { q: "Qaysi shaharlarda ishlaydi?", a: "Hozir Navoiy viloyatida. Boshqa hududlar mutaxassislar paydo bo'lishi bilan ochiladi." },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="savollar" className="py-20 lg:py-28 bg-white border-t border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-16 items-start">
        <div className="lg:sticky lg:top-24">
          <Reveal>
            <SectionHead
              eyebrow="Savollar"
              title="Ko'p so'raladigan savollar"
              lead="Buyurtma berish, to'lov va mutaxassis tekshiruvi bo'yicha eng muhim javoblar."
            />
          </Reveal>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQ.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={f.q} className="py-1">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-start justify-between gap-4 text-left group"
                >
                  <span className="font-bold text-slate-900 text-lg leading-snug group-hover:text-brand-800 transition-colors">
                    {f.q}
                  </span>
                  <span
                    className={[
                      'shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200',
                      isOpen ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-700',
                    ].join(' ')}
                    aria-hidden
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform duration-300 ease-fluid ${isOpen ? 'rotate-45' : ''}`}
                      strokeWidth={2}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 text-slate-600 leading-relaxed max-w-[65ch]">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
