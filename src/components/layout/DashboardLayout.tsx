import React, { useState, useCallback, useEffect } from 'react';
import { Link, Outlet, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Bell,
  LayoutDashboard,
  Search,
  Calendar,
  MessageSquare,
  User,
  Clock,
  Users,
  ShieldCheck,
  LifeBuoy,
} from 'lucide-react';
import { Sidebar } from './Sidebar';
import { LogoMark } from './Logo';
import { Avatar } from '../ui/Avatar';
import { useAuth } from '../../hooks/useAuth';
import { PageSpinner } from '../ui/Spinner';
import { useNotifications } from '../../hooks/useNotifications';
import { getMyBookings, BOOKINGS_CHANGED_EVENT } from '../../api/bookings';
import { MobileTabBar, type MobileTabItem } from './MobileTabBar';

interface DashboardLayoutProps {
  requireRole?: 'parent' | 'nanny' | 'admin' | ('parent' | 'nanny' | 'admin')[];
}

export function DashboardLayout({ requireRole }: DashboardLayoutProps) {
  const { user, djangoUser, role, isReady, isLoggedIn } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [pendingBookings, setPendingBookings] = useState(0);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const roleForBadge = role === 'admin' ? null : role;
  useEffect(() => {
    if (!isLoggedIn || !roleForBadge) { setPendingBookings(0); return; }
    let alive = true;
    const load = () => {
      getMyBookings('pending')
        .then(r => { if (alive) setPendingBookings(r.count ?? r.results?.length ?? 0); })
        .catch(() => { /* belgi ixtiyoriy */ });
    };
    load();
    const onVisible = () => { if (document.visibilityState === 'visible') load(); };
    window.addEventListener(BOOKINGS_CHANGED_EVENT, load);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      alive = false;
      window.removeEventListener(BOOKINGS_CHANGED_EVENT, load);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [isLoggedIn, roleForBadge]);

  const handleUnreadCount = useCallback((count: number) => setUnreadCount(count), []);
  useNotifications(undefined, handleUnreadCount);

  if (!isReady) return <PageSpinner />;
  if (!isLoggedIn) return <Navigate to="/" replace />;

  const allowedRoles = requireRole
    ? Array.isArray(requireRole) ? requireRole : [requireRole]
    : ['parent', 'nanny', 'admin'];

  if (role && !allowedRoles.includes(role)) {
    const redirect = role === 'admin' ? '/admin' : '/dashboard';
    return <Navigate to={redirect} replace />;
  }

  const displayName  = djangoUser?.name || user?.displayName || 'Foydalanuvchi';
  const displayPhoto = djangoUser?.photo || user?.photoURL || null;

  const mobileTabs: MobileTabItem[] =
    role === 'admin'
      ? [
          { id: '/admin',               label: 'Asosiy',    color: '#7c3aed', icon: <LayoutDashboard className="anim-tab-icon" aria-hidden="true" />, onSelect: () => navigate('/admin') },
          { id: '/admin/nannies',       label: 'Enagalar',  color: '#d97706', icon: <Users className="anim-tab-icon" aria-hidden="true" />,           onSelect: () => navigate('/admin/nannies') },
          { id: '/admin/verifications', label: 'Tekshiruv', color: '#0f766e', icon: <ShieldCheck className="anim-tab-icon" aria-hidden="true" />,     onSelect: () => navigate('/admin/verifications') },
          { id: '/admin/bookings',      label: 'Buyurtma',  color: '#4338ca', icon: <Calendar className="anim-tab-icon" aria-hidden="true" />,        onSelect: () => navigate('/admin/bookings') },
          { id: '/admin/support',       label: 'Yordam',    color: '#80374c', icon: <LifeBuoy className="anim-tab-icon" aria-hidden="true" />,        onSelect: () => navigate('/admin/support') },
        ]
      : role === 'nanny'
        ? [
            { id: '/dashboard',          label: 'Asosiy',   color: '#7c3aed', icon: <LayoutDashboard className="anim-tab-icon" aria-hidden="true" />, onSelect: () => navigate('/dashboard') },
            { id: '/dashboard/bookings', label: 'Buyurtma', color: '#d97706', icon: <Calendar className="anim-tab-icon" aria-hidden="true" />,        badge: pendingBookings, onSelect: () => navigate('/dashboard/bookings') },
            { id: '/dashboard/schedule', label: 'Jadval',   color: '#4338ca', icon: <Clock className="anim-tab-icon" aria-hidden="true" />,           onSelect: () => navigate('/dashboard/schedule') },
            { id: '/dashboard/messages', label: 'Xabarlar', color: '#0f766e', icon: <MessageSquare className="anim-tab-icon" aria-hidden="true" />,   onSelect: () => navigate('/dashboard/messages') },
            { id: '/dashboard/profile',  label: 'Profil',   color: '#6d28d9', icon: <User className="anim-tab-icon" aria-hidden="true" />,            onSelect: () => navigate('/dashboard/profile') },
          ]
        : [
            { id: '/dashboard',          label: 'Asosiy',   color: '#7c3aed', icon: <LayoutDashboard className="anim-tab-icon" aria-hidden="true" />, onSelect: () => navigate('/dashboard') },
            { id: '/dashboard/search',   label: 'Izlash',   color: '#d97706', icon: <Search className="anim-tab-icon" aria-hidden="true" />,          onSelect: () => navigate('/dashboard/search') },
            { id: '/dashboard/bookings', label: 'Buyurtma', color: '#4338ca', icon: <Calendar className="anim-tab-icon" aria-hidden="true" />,        badge: pendingBookings, onSelect: () => navigate('/dashboard/bookings') },
            { id: '/dashboard/messages', label: 'Xabarlar', color: '#0f766e', icon: <MessageSquare className="anim-tab-icon" aria-hidden="true" />,   onSelect: () => navigate('/dashboard/messages') },
            { id: '/dashboard/profile',  label: 'Profil',   color: '#6d28d9', icon: <User className="anim-tab-icon" aria-hidden="true" />,            onSelect: () => navigate('/dashboard/profile') },
          ];

  const activeTabId =
    mobileTabs.find(t => pathname === t.id)?.id ??
    mobileTabs.find(t => t.id !== '/dashboard' && t.id !== '/admin' && pathname.startsWith(t.id))?.id ??
    mobileTabs[0].id;

  return (
    <div className="flex h-[100dvh] bg-slate-50 overflow-hidden">
      <Sidebar
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
        unreadNotifications={unreadCount}
        pendingBookings={pendingBookings}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobil yuqori panel */}
        <header className="lg:hidden flex items-center justify-between h-14 px-4 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Menyuni ochish"
            className="w-10 h-10 -ml-1.5 flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 active:scale-95 transition-all"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <LogoMark className="w-7 h-7" />
            <span className="font-extrabold text-slate-900 text-sm tracking-tight">Parvona</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => navigate(role === 'admin' ? '/admin' : '/dashboard/notifications')}
              aria-label="Bildirishnomalar"
              className="relative w-10 h-10 flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => navigate(role === 'admin' ? '/admin' : '/dashboard/profile')}
              aria-label="Profil"
              className="rounded-full"
            >
              <Avatar src={displayPhoto} name={displayName} size="sm" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-28 lg:pb-0">
          <Outlet />
        </main>

        <MobileTabBar items={mobileTabs} activeId={activeTabId} ariaLabel="Kabinet mobil navigatsiyasi" />
      </div>
    </div>
  );
}
