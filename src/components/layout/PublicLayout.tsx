import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Home, LayoutGrid, Users, MapPin, LogIn, LayoutDashboard } from 'lucide-react';
import { AuthGateProvider, useAuthGate } from '../../pages/landing/auth/AuthGate';
import { useAuthStore } from '../../store/useAuthStore';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { MobileTabBar, type MobileTabItem } from './MobileTabBar';

function PublicMobileDock() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { open: openAuth } = useAuthGate();
  const { firebaseUser, djangoUser, role } = useAuthStore();
  const [activeId, setActiveId] = useState('home');

  const isLoggedIn = !!firebaseUser || !!djangoUser;
  const dashPath = role === 'admin' ? '/admin' : '/dashboard';

  // Landing bo'limlari ko'ringanda pastki egri chiziqli tabni avtomatik siljitish
  useEffect(() => {
    if (pathname !== '/') return;
    const ids = ['xizmatlar', 'xizmat-korsatuvchilar', 'xarita'];
    const obs = new IntersectionObserver(
      entries => {
        const visible = entries.find(e => e.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 },
    );

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    const topSentinel = document.getElementById('asosiy');
    const topObs = topSentinel
      ? new IntersectionObserver(
          entries => {
            if (entries[0]?.isIntersecting && window.scrollY < 260) {
              setActiveId('home');
            }
          },
          { threshold: 0 },
        )
      : null;

    if (topSentinel && topObs) topObs.observe(topSentinel);

    return () => {
      obs.disconnect();
      topObs?.disconnect();
    };
  }, [pathname]);

  // /provider/:id sahifasida pastki "Buyurtma berish" paneli bilan to'qnashmaslik uchun yashiramiz
  if (pathname !== '/') return null;

  const jumpTo = (id: string) => {
    setActiveId(id);
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const items: MobileTabItem[] = [
    {
      id: 'home',
      label: 'Bosh sahifa',
      color: '#7c3aed',
      icon: <Home className="anim-tab-icon" aria-hidden="true" />,
      onSelect: () => jumpTo('home'),
    },
    {
      id: 'xizmatlar',
      label: 'Xizmatlar',
      color: '#d97706',
      icon: <LayoutGrid className="anim-tab-icon" aria-hidden="true" />,
      onSelect: () => jumpTo('xizmatlar'),
    },
    {
      id: 'xizmat-korsatuvchilar',
      label: 'Mutaxassislar',
      color: '#6d28d9',
      icon: <Users className="anim-tab-icon" aria-hidden="true" />,
      onSelect: () => jumpTo('xizmat-korsatuvchilar'),
    },
    {
      id: 'xarita',
      label: 'Xarita',
      color: '#4338ca',
      icon: <MapPin className="anim-tab-icon" aria-hidden="true" />,
      onSelect: () => jumpTo('xarita'),
    },
    {
      id: 'auth',
      label: isLoggedIn ? 'Kabinet' : 'Kirish',
      color: '#0f766e',
      icon: isLoggedIn
        ? <LayoutDashboard className="anim-tab-icon" aria-hidden="true" />
        : <LogIn className="anim-tab-icon" aria-hidden="true" />,
      onSelect: () => {
        if (isLoggedIn) navigate(dashPath);
        else openAuth();
      },
    },
  ];

  return <MobileTabBar items={items} activeId={activeId} ariaLabel="Asosiy mobil navigatsiya" />;
}

/** Ommaviy sahifalar qobig'i: landing va /provider/:id uchun umumiy */
export function PublicLayout() {
  const { pathname, hash } = useLocation();

  // Sahifa almashganda yuqoriga; #anchor bo'lsa - unga
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <AuthGateProvider>
      <a href="#asosiy" className="skip-link">Asosiy mazmunga o'tish</a>
      <SiteHeader />
      <main id="asosiy" className="min-h-[100dvh] pt-24 overflow-x-clip">
        <Outlet />
      </main>
      <SiteFooter />
      <PublicMobileDock />
    </AuthGateProvider>
  );
}
