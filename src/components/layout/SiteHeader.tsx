import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  LayoutDashboard,
  LogIn,
  LogOut,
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
import { Logo } from './Logo';
import { Avatar } from '../ui/Avatar';
import { CommandMenu } from './CommandMenu';

const NAV_LINKS = [
  { id: 'xizmatlar',             href: '/#xizmatlar',             label: 'Xizmatlar',     icon: Sparkles    },
  { id: 'xizmat-korsatuvchilar', href: '/#xizmat-korsatuvchilar', label: 'Mutaxassislar', icon: Users       },
  { id: 'xarita',                href: '/#xarita',                label: 'Xarita',        icon: MapPin      },
  { id: 'afzalliklar',           href: '/#afzalliklar',           label: 'Afzalliklar',   icon: ShieldCheck },
  { id: 'qanday-ishlaydi',       href: '/#qanday-ishlaydi',       label: 'Jarayon',       icon: Layers      },
  { id: 'kelajak',               href: '/#kelajak',               label: 'Kelajak',       icon: Compass     },
];

export function SiteHeader() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { open: openAuth } = useAuthGate();
  const { firebaseUser, djangoUser, role, isAuthReady, logout } = useAuthStore();
  const reduce = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [ribbonOpen, setRibbonOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string>(NAV_LINKS[0].href);
  const userRef = useRef<HTMLDivElement>(null);

  const isLoggedIn  = !!firebaseUser || !!djangoUser;
  const displayName = djangoUser?.name || firebaseUser?.displayName || 'Foydalanuvchi';
  const contactHint = djangoUser?.phone || djangoUser?.email || firebaseUser?.email || '';
  const photo       = djangoUser?.photo || firebaseUser?.photoURL || null;
  const dashPath    = role === 'admin' ? '/admin' : '/dashboard';
  const roleLabel   = role === 'admin' ? 'Administrator' : role === 'nanny' ? 'Mutaxassis' : 'Ota-ona';

  const { scrollY, scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    setScrolled(prev => (prev === next ? prev : next));
  });

  // Sahifa bo'limi ko'rinishini kuzatish (nav pill avtomatik ergashadi)
  useEffect(() => {
    if (pathname !== '/') return;
    const obs = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting);
        if (visible?.target.id) {
          const match = NAV_LINKS.find(l => l.id === visible.target.id);
          if (match) setActiveHref(match.href);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.01 },
    );

    NAV_LINKS.forEach(l => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [pathname]);

  // Ctrl+K / Cmd+K tezkor qidiruv tugmasi
  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setCmdOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    if (!userOpen) return;
    const onDown = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setUserOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [userOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const jumpTo = (href: string) => {
    setActiveHref(href);
    setMenuOpen(false);
    const id = href.replace(/^\/?#/, '');
    const el = document.getElementById(id);
    if (pathname === '/' && el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(href);
    }
  };

  const showRibbon = ribbonOpen && !scrolled && !menuOpen;
  const pillTargetHref = hoveredHref ?? activeHref;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        {/* Yuqori e'lon lentasi */}
        <AnimatePresence initial={false}>
          {showRibbon && (
            <motion.div
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              className="pointer-events-auto overflow-hidden bg-gradient-to-r from-brand-900 via-brand-700 to-brand-900 text-white border-b border-white/10"
            >
              <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-8 flex items-center justify-center gap-2.5 text-[11px] sm:text-xs font-medium relative">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 border border-white/15 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                  <Sparkles className="w-2.5 h-2.5 text-sun-300" aria-hidden />
                  <span>Navoiy</span>
                </span>
                <span className="truncate text-white/95">
                  Hujjati tekshirilgan enaga, uy tozalash va parvarish mutaxassislari bir joyda
                </span>
                <button
                  type="button"
                  onClick={() => jumpTo('/#xizmat-korsatuvchilar')}
                  className="hidden sm:inline-flex items-center gap-1 font-bold text-sun-300 hover:text-sun-200 transition-colors shrink-0 underline underline-offset-2"
                >
                  <span>Tanlash</span>
                  <ArrowRight className="w-3 h-3" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => setRibbonOpen(false)}
                  aria-label="Xabarnomani yopish"
                  className="absolute right-2 sm:right-4 p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asosiy navigatsiya qobig'i */}
        <div
          className={[
            'pointer-events-auto transition-all duration-300 ease-fluid mx-auto',
            scrolled && !menuOpen
              ? 'lg:mt-3 lg:max-w-[78rem] lg:rounded-full bg-white/92 backdrop-blur-xl border-b lg:border border-slate-200/85 shadow-brand-md lg:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_36px_-10px_rgba(76,29,149,0.18)]'
              : menuOpen
                ? 'bg-white border-b border-slate-200/85'
                : 'bg-slate-50/85 backdrop-blur-lg border-b border-slate-200/70',
          ].join(' ')}
        >
          <div
            className={[
              'mx-auto px-3.5 sm:px-6 flex items-center justify-between gap-2.5 transition-[height] duration-300',
              scrolled ? 'h-15 lg:px-5 max-w-7xl' : 'h-16 lg:px-8 max-w-7xl',
            ].join(' ')}
          >
            <Logo showTag />

            {/* Desktop bo'limlar menyusi */}
            <nav
              className="hidden xl:flex items-center gap-0.5 rounded-full bg-slate-100/85 border border-slate-200/75 p-1"
              aria-label="Asosiy menyu"
              onMouseLeave={() => setHoveredHref(null)}
            >
              {NAV_LINKS.map(l => {
                const Icon = l.icon;
                const isPillHere = pillTargetHref === l.href;
                const isCurrent = activeHref === l.href;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={e => {
                      if (pathname === '/') {
                        e.preventDefault();
                        jumpTo(l.href);
                      }
                    }}
                    onMouseEnter={() => setHoveredHref(l.href)}
                    className={[
                      'relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] transition-colors whitespace-nowrap z-10',
                      isCurrent ? 'font-bold text-brand-900' : 'font-medium text-slate-700 hover:text-brand-900',
                    ].join(' ')}
                  >
                    {isPillHere && !reduce && (
                      <motion.span
                        layoutId="header-nav-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white shadow-xs border border-brand-200/70 -z-10"
                        aria-hidden
                      />
                    )}
                    <Icon
                      className={`w-3.5 h-3.5 ${isCurrent ? 'text-brand-700' : 'text-slate-400'}`}
                      strokeWidth={1.9}
                      aria-hidden
                    />
                    <span>{l.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Desktop o'ng harakatlar: Qidirish ⌘K, G'amxo'r bo'lish, Kirish/Profil */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                title="Tezkor qidiruv (Ctrl + K)"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200/90 bg-white/85 hover:bg-white hover:border-brand-300 text-xs font-semibold text-slate-700 shadow-2xs transition-all"
              >
                <Search className="w-3.5 h-3.5 text-brand-700" strokeWidth={2} aria-hidden />
                <span className="hidden xl:inline">Qidirish...</span>
                <kbd className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-500">
                  ⌘K
                </kbd>
              </button>

              {isAuthReady && !isLoggedIn && (
                <>
                  <a
                    href="/#mutaxassis-bolish"
                    onClick={e => {
                      if (pathname === '/') {
                        e.preventDefault();
                        jumpTo('/#mutaxassis-bolish');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200/90 bg-white/85 hover:bg-brand-50 hover:border-brand-200 text-xs font-semibold text-slate-700 hover:text-brand-800 transition-colors whitespace-nowrap"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-brand-700" strokeWidth={1.9} aria-hidden />
                    <span>G'amxo'r bo'lish</span>
                  </a>
                  <button
                    type="button"
                    onClick={openAuth}
                    className="group inline-flex items-center gap-2 pl-3.5 pr-1.5 py-1.5 rounded-full text-xs font-bold bg-brand-700 text-white hover:bg-brand-800 active:scale-[0.98] transition-[background-color,transform] duration-200 shadow-brand-sm whitespace-nowrap"
                  >
                    <span>Kirish</span>
                    <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
                    </span>
                  </button>
                </>
              )}

              {isAuthReady && isLoggedIn && (
                <div className="relative" ref={userRef}>
                  <button
                    type="button"
                    onClick={() => setUserOpen(o => !o)}
                    className="flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1 bg-white/95 border border-slate-200/90 hover:border-brand-300 hover:bg-white transition-colors shadow-2xs"
                    aria-haspopup="menu"
                    aria-expanded={userOpen}
                  >
                    <Avatar src={photo} name={displayName} size="sm" />
                    <span className="text-xs font-bold text-slate-800 max-w-[8.5rem] truncate">{displayName}</span>
                  </button>
                  <AnimatePresence>
                    {userOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: [0.32, 0.72, 0, 1] }}
                        role="menu"
                        className="absolute right-0 mt-2 w-60 bg-white border border-slate-200/90 rounded-2xl p-1.5 shadow-brand-md z-50"
                      >
                        <div className="px-3 py-2.5 mb-1 border-b border-slate-100">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-extrabold text-slate-900 truncate">{displayName}</p>
                            <span className="px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-700 text-[10px] font-bold shrink-0">
                              {roleLabel}
                            </span>
                          </div>
                          {contactHint && (
                            <p className="text-[11px] text-slate-500 truncate mt-0.5">{contactHint}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => { setUserOpen(false); navigate(dashPath); }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-800 transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-brand-700" strokeWidth={1.8} aria-hidden />
                          Shaxsiy kabinet
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => { setUserOpen(false); jumpTo('/#xizmat-korsatuvchilar'); }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-800 transition-colors"
                        >
                          <Users className="w-4 h-4 text-slate-500" strokeWidth={1.8} aria-hidden />
                          Mutaxassislar
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={async () => { setUserOpen(false); await logout(); }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors mt-0.5"
                        >
                          <LogOut className="w-4 h-4" strokeWidth={1.8} aria-hidden />
                          Chiqish
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Mobil va planshet o'ng harakatlar: Qidiruv + Kirish/Kabinet + Ramkali Menyu */}
            <div className="lg:hidden flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => { setMenuOpen(false); setCmdOpen(true); }}
                aria-label="Qidirish"
                title="Tezkor qidiruv"
                className="w-9 h-9 rounded-xl border border-slate-200/90 bg-white/85 text-brand-700 hover:bg-white hover:border-brand-300 flex items-center justify-center active:scale-95 transition-all"
              >
                <Search className="w-4 h-4" strokeWidth={2} aria-hidden />
              </button>

              {isAuthReady && !isLoggedIn && !menuOpen && (
                <button
                  type="button"
                  onClick={openAuth}
                  className="h-9 px-3 rounded-xl text-xs font-bold bg-brand-700 text-white hover:bg-brand-800 active:scale-[0.97] transition-[background-color,transform] shadow-brand-sm flex items-center gap-1.5"
                >
                  <LogIn className="w-3.5 h-3.5" aria-hidden />
                  <span>Kirish</span>
                </button>
              )}

              {isAuthReady && isLoggedIn && !menuOpen && (
                <button
                  type="button"
                  onClick={() => navigate(dashPath)}
                  aria-label="Shaxsiy kabinet"
                  className="rounded-full p-0.5 ring-1 ring-slate-200 bg-white hover:ring-brand-400 transition-all"
                >
                  <Avatar src={photo} name={displayName} size="sm" />
                </button>
              )}

              <button
                type="button"
                className={[
                  'w-9 h-9 flex items-center justify-center rounded-xl border transition-all active:scale-95',
                  menuOpen
                    ? 'bg-brand-50 border-brand-200 text-brand-700'
                    : 'bg-white/85 border-slate-200/90 text-slate-800 hover:border-brand-300',
                ].join(' ')}
                onClick={() => setMenuOpen(o => !o)}
                aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
                aria-expanded={menuOpen}
              >
                <span className="relative w-4 h-3.5 flex flex-col justify-center items-center" aria-hidden>
                  <span
                    className={[
                      'absolute h-[2px] w-4 rounded-full bg-current transition-transform duration-300 ease-fluid',
                      menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5',
                    ].join(' ')}
                  />
                  <span
                    className={[
                      'absolute h-[2px] w-4 rounded-full bg-current transition-opacity duration-200',
                      menuOpen ? 'opacity-0' : 'opacity-100',
                    ].join(' ')}
                  />
                  <span
                    className={[
                      'absolute h-[2px] w-4 rounded-full bg-current transition-transform duration-300 ease-fluid',
                      menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5',
                    ].join(' ')}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Scroll progress chizig'i */}
          {!reduce && !menuOpen && (
            <div className={scrolled ? 'lg:px-6 overflow-hidden' : 'overflow-hidden'}>
              <motion.div
                style={{ scaleX: progressScaleX, transformOrigin: '0%' }}
                className="h-[2px] w-full bg-gradient-to-r from-brand-500 via-brand-600 to-sun-400"
                aria-hidden
              />
            </div>
          )}
        </div>

        {/* Ixcham va tartibli mobil menyu paneli */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              className="lg:hidden pointer-events-auto fixed inset-x-0 top-16 bottom-0 z-50 bg-slate-50/98 backdrop-blur-2xl flex flex-col overflow-y-auto border-t border-slate-200/80"
            >
              <nav className="flex-1 px-4 pt-4 pb-6 flex flex-col gap-4 max-w-lg mx-auto w-full" aria-label="Mobil menyu">
                {/* Tezkor qidiruv tugmasi */}
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); setCmdOpen(true); }}
                  className="w-full py-2.5 px-3.5 rounded-2xl border border-slate-200/90 bg-white text-xs font-semibold text-slate-700 flex items-center justify-between shadow-2xs hover:border-brand-300 transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <Search className="w-4 h-4 text-brand-700" aria-hidden />
                    <span>Xizmat, hudud yoki mutaxassis qidirish...</span>
                  </span>
                  <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-500">
                    ⌘K
                  </kbd>
                </button>

                {/* Foydalanuvchi holati */}
                {isAuthReady && isLoggedIn && (
                  <div className="p-3 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between gap-2 shadow-2xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar src={photo} name={displayName} size="md" />
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-900 truncate">{displayName}</p>
                        <p className="text-[11px] font-semibold text-brand-700 truncate">{roleLabel}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => { setMenuOpen(false); navigate(dashPath); }}
                        className="px-2.5 py-1.5 rounded-xl bg-brand-700 text-white text-xs font-bold shadow-xs"
                      >
                        Kabinet
                      </button>
                      <button
                        type="button"
                        onClick={async () => { setMenuOpen(false); await logout(); }}
                        className="px-2.5 py-1.5 rounded-xl bg-red-50 text-red-700 border border-red-200/70 text-xs font-bold flex items-center gap-1"
                      >
                        <LogOut className="w-3.5 h-3.5" aria-hidden />
                        <span>Chiqish</span>
                      </button>
                    </div>
                  </div>
                )}

                {isAuthReady && !isLoggedIn && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => { setMenuOpen(false); openAuth(); }}
                      className="py-2.5 px-3 rounded-xl border border-slate-200/90 bg-white text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5 shadow-2xs active:scale-[0.98] transition-all"
                    >
                      <LogIn className="w-3.5 h-3.5 text-brand-700" aria-hidden />
                      <span>Kirish</span>
                    </button>
                    <a
                      href="/#mutaxassis-bolish"
                      onClick={e => {
                        if (pathname === '/') {
                          e.preventDefault();
                          jumpTo('/#mutaxassis-bolish');
                        } else {
                          setMenuOpen(false);
                        }
                      }}
                      className="py-2.5 px-3 rounded-xl bg-brand-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-brand-sm active:scale-[0.98] transition-all"
                    >
                      <UserPlus className="w-3.5 h-3.5" aria-hidden />
                      <span>G'amxo'r bo'lish</span>
                    </a>
                  </div>
                )}

                {/* 2 ustunli ixcham bo'limlar panjarasi */}
                <div>
                  <p className="px-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                    Bo'limlar
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {NAV_LINKS.map(l => {
                      const Icon = l.icon;
                      const active = activeHref === l.href;
                      return (
                        <a
                          key={l.href}
                          href={l.href}
                          onClick={e => {
                            if (pathname === '/') {
                              e.preventDefault();
                              jumpTo(l.href);
                            } else {
                              setMenuOpen(false);
                            }
                          }}
                          className={[
                            'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98]',
                            active
                              ? 'bg-brand-700 text-white shadow-brand-sm'
                              : 'bg-white border border-slate-200/85 text-slate-700 hover:border-brand-300 hover:text-brand-900',
                          ].join(' ')}
                        >
                          <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-brand-700'}`} aria-hidden />
                          <span className="truncate">{l.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Tezkor xizmatlar */}
                <div>
                  <p className="px-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                    Tezkor xizmatlar
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {SERVICE_CATEGORIES.map(c => {
                      const Icon = c.icon;
                      return (
                        <a
                          key={c.slug}
                          href={`/?xizmat=${c.slug}#xizmat-korsatuvchilar`}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl bg-white border border-slate-200/85 px-3 py-2.5 text-xs font-bold text-slate-800 hover:border-brand-300 active:scale-[0.98] transition-all"
                        >
                          <span
                            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: c.tone.bg, color: c.tone.ink }}
                          >
                            <Icon className="w-3.5 h-3.5" aria-hidden />
                          </span>
                          <span className="truncate">{c.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </nav>

              <div className="sticky bottom-0 bg-white/95 backdrop-blur-xl border-t border-slate-200/85 px-4 py-3.5">
                <p className="text-center font-mono text-[11px] text-slate-500">
                  Navoiy viloyati · parvona.uz / enagam.uz
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandMenu open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}
