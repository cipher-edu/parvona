import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  Calculator,
  HelpCircle,
  Layers,
  LayoutDashboard,
  LogIn,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../config/services';
import { useAuthStore } from '../../store/useAuthStore';
import { useAuthGate } from '../../pages/landing/auth/AuthGate';

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: 'Xizmatlar' | 'Hududlar' | "Bo'limlar" | 'Harakatlar';
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  accent?: { bg: string; ink: string };
  action: () => void;
}

const REGIONS = [
  { name: 'Navoiy shahri', hint: 'Markaz va barcha mahallalar' },
  { name: 'Karmana', hint: 'Karmana tumani mutaxassislari' },
  { name: 'Zarafshon', hint: 'Zarafshon shahri xizmatlari' },
  { name: 'Qiziltepa', hint: 'Qiziltepa tumani' },
  { name: 'Nurota', hint: 'Nurota tumani' },
  { name: 'Uchquduq', hint: 'Uchquduq tumani' },
];

export function CommandMenu({ open, onClose }: CommandMenuProps) {
  const navigate = useNavigate();
  const { open: openAuth } = useAuthGate();
  const { firebaseUser, djangoUser, role } = useAuthStore();
  const reduce = useReducedMotion();

  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const isLoggedIn = !!firebaseUser || !!djangoUser;
  const dashPath = role === 'admin' ? '/admin' : '/dashboard';

  const jumpSection = (hash: string) => {
    onClose();
    const id = hash.replace(/^\/?#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const allItems = useMemo<CommandItem[]>(() => {
    const services: CommandItem[] = SERVICE_CATEGORIES.map(c => {
      const Icon = c.icon;
      return {
        id: `svc-${c.slug}`,
        group: 'Xizmatlar',
        label: c.label,
        hint: c.short,
        keywords: `${c.label} ${c.short} ${c.description} ${c.slug}`.toLowerCase(),
        icon: <Icon className="w-4 h-4" strokeWidth={1.85} aria-hidden />,
        accent: { bg: c.tone.bg, ink: c.tone.ink },
        action: () => {
          onClose();
          navigate(`/?xizmat=${c.slug}#xizmat-korsatuvchilar`);
        },
      };
    });

    const sections: CommandItem[] = [
      {
        id: 'sec-providers',
        group: "Bo'limlar",
        label: 'Mutaxassislar katalogi',
        hint: 'Profil, video-intervyu va filtrlar',
        keywords: 'mutaxassislar enagalar katalog profil filter video',
        icon: <Users className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#xizmat-korsatuvchilar'),
      },
      {
        id: 'sec-map',
        group: "Bo'limlar",
        label: 'Jonli xarita',
        hint: "Yaqin atrofdagi mutaxassislarni ko'rish",
        keywords: 'xarita map geolokatsiya manzil yaqin',
        icon: <MapPin className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#xarita'),
      },
      {
        id: 'sec-advantages',
        group: "Bo'limlar",
        label: 'Afzalliklar va kafolat',
        hint: 'Hujjat tekshiruvi va xavfsizlik',
        keywords: 'afzalliklar xavfsizlik kafolat pasport hujjat',
        icon: <ShieldCheck className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#afzalliklar'),
      },
      {
        id: 'sec-how',
        group: "Bo'limlar",
        label: 'Buyurtma jarayoni',
        hint: "4 qadamda xizmat ko'rsatuvchi topish",
        keywords: 'qanday ishlaydi jarayon buyurtma qadam',
        icon: <Layers className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#qanday-ishlaydi'),
      },
      {
        id: 'sec-pricing',
        group: "Bo'limlar",
        label: 'Narx kalkulyatori',
        hint: "Soatlik va kunlik to'lov hisobi",
        keywords: 'narx kalkulyator tarif soatlik hisob',
        icon: <Calculator className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#narx'),
      },
      {
        id: 'sec-roadmap',
        group: "Bo'limlar",
        label: "Yo'l xaritasi",
        hint: 'Platformaning kelgusi bosqichlari',
        keywords: 'kelajak roadmap rivojlanish',
        icon: <Compass className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#kelajak'),
      },
      {
        id: 'sec-faq',
        group: "Bo'limlar",
        label: 'Savol-javoblar',
        hint: "Ko'p beriladigan savollarga javob",
        keywords: 'savol javob faq yordam',
        icon: <HelpCircle className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#savollar'),
      },
    ];

    const regions: CommandItem[] = REGIONS.map(r => ({
      id: `reg-${r.name}`,
      group: 'Hududlar',
      label: r.name,
      hint: r.hint,
      keywords: `${r.name} ${r.hint} hudud tuman shahar navoiy`.toLowerCase(),
      icon: <MapPin className="w-4 h-4" aria-hidden />,
      action: () => {
        onClose();
        navigate(`/?q=${encodeURIComponent(r.name)}#xizmat-korsatuvchilar`);
      },
    }));

    const actions: CommandItem[] = [
      isLoggedIn
        ? {
            id: 'act-dash',
            group: 'Harakatlar',
            label: 'Shaxsiy kabinetga kirish',
            hint: 'Buyurtmalar, xabarlar va profil',
            keywords: 'kabinet profil buyurtma dashboard',
            icon: <LayoutDashboard className="w-4 h-4" aria-hidden />,
            action: () => {
              onClose();
              navigate(dashPath);
            },
          }
        : {
            id: 'act-login',
            group: 'Harakatlar',
            label: "Tizimga kirish / Ro'yxatdan o'tish",
            hint: 'Email, Google yoki Telegram orqali',
            keywords: 'kirish login royxat telegram google',
            icon: <LogIn className="w-4 h-4" aria-hidden />,
            action: () => {
              onClose();
              openAuth();
            },
          },
      {
        id: 'act-become',
        group: 'Harakatlar',
        label: "G'amxo'r / Mutaxassis bo'lish",
        hint: 'Xizmat taklif qilish va buyurtma olish',
        keywords: 'mutaxassis bolish ish enaga anketa',
        icon: <UserPlus className="w-4 h-4" aria-hidden />,
        action: () => jumpSection('#mutaxassis-bolish'),
      },
    ];

    return [...services, ...actions, ...sections, ...regions];
  }, [dashPath, isLoggedIn, navigate, onClose, openAuth]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems.filter(
      item =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    );
  }, [allItems, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setCursor(0);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor(c => (filtered.length ? (c + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor(c => (filtered.length ? (c - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[cursor]) {
        e.preventDefault();
        filtered[cursor].action();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cursor, filtered, onClose, open]);

  const groups = useMemo(() => {
    const order: CommandItem['group'][] = ['Xizmatlar', 'Harakatlar', "Bo'limlar", 'Hududlar'];
    const map = new Map<CommandItem['group'], { item: CommandItem; idx: number }[]>();
    filtered.forEach((item, idx) => {
      const arr = map.get(item.group) ?? [];
      arr.push({ item, idx });
      map.set(item.group, arr);
    });
    return order
      .filter(g => map.has(g))
      .map(g => ({ group: g, entries: map.get(g)! }));
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-16 sm:pt-24 bg-brand-950/45 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Tezkor qidiruv"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-xl rounded-[1.5rem] bg-white border border-slate-200/90 shadow-[0_28px_70px_-15px_rgba(30,16,60,0.42)] overflow-hidden"
          >
            {/* Qidiruv maydoni */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200/80 bg-slate-50/70">
              <span className="w-8 h-8 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
                <Search className="w-4 h-4" strokeWidth={2} aria-hidden />
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Xizmat, hudud yoki bo'lim qidiring (masalan: Enaga, Karmana)..."
                className="flex-1 bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
                  aria-label="Matnni tozalash"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md border border-slate-200 bg-white font-mono text-[10px] font-semibold text-slate-500">
                  ESC
                </kbd>
              )}
              <button
                type="button"
                onClick={onClose}
                className="sm:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/60"
                aria-label="Yopish"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Natijalar ro'yxati */}
            <div className="max-h-[60dvh] overflow-y-auto p-2.5 space-y-3">
              {groups.length === 0 ? (
                <div className="py-10 text-center">
                  <Sparkles className="w-7 h-7 text-brand-400 mx-auto mb-2" aria-hidden />
                  <p className="text-sm font-semibold text-slate-800">Hech narsa topilmadi</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Enaga, uy tozalash, Karmana yoki xarita so'zlari bilan urinib ko'ring.
                  </p>
                </div>
              ) : (
                groups.map(({ group, entries }) => (
                  <div key={group}>
                    <p className="px-2.5 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      {group}
                    </p>
                    <div className="space-y-1">
                      {entries.map(({ item, idx }) => {
                        const active = idx === cursor;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setCursor(idx)}
                            onClick={item.action}
                            className={[
                              'w-full flex items-center gap-3 px-2.5 py-2 rounded-xl text-left transition-colors',
                              active
                                ? 'bg-brand-50 text-brand-950 ring-1 ring-brand-200/80'
                                : 'hover:bg-slate-50 text-slate-800',
                            ].join(' ')}
                          >
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                              style={
                                item.accent
                                  ? { background: item.accent.bg, color: item.accent.ink }
                                  : {
                                      background: active ? 'var(--color-brand-700)' : 'var(--color-slate-100)',
                                      color: active ? '#ffffff' : 'var(--color-brand-700)',
                                    }
                              }
                            >
                              {item.icon}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold leading-tight truncate">{item.label}</span>
                              <span className="block text-xs text-slate-500 truncate mt-0.5">{item.hint}</span>
                            </span>
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 transition-transform ${
                                active ? 'text-brand-700 translate-x-0.5' : 'text-slate-300'
                              }`}
                              aria-hidden
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pastki yo'riqnoma */}
            <div className="px-4 py-2.5 border-t border-slate-200/80 bg-slate-50/80 flex items-center justify-between text-[11px] text-slate-500">
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px]">↑↓</kbd>
                  Tanlash
                </span>
                <span className="hidden sm:inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[10px]">Enter</kbd>
                  O'tish
                </span>
                <span className="sm:hidden">Kerakli bandni bosing</span>
              </div>
              <span className="font-mono text-[10px] font-semibold text-brand-700">parvona.uz · enagam.uz</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
