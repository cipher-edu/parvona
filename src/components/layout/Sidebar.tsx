import React, { useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, Calendar, MessageSquare, Bell,
  Settings, LogOut, Search, TrendingUp, Clock,
  Users, ShieldCheck, CreditCard, HeartHandshake, X, Star, LifeBuoy, Gift, Crown, ArrowUpRight,
} from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { LogoMark } from './Logo';
import { useAuth } from '../../hooks/useAuth';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
  badge?: number;
}

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  unreadNotifications?: number;
  pendingBookings?: number;
}

function useNavItems(role: string | null, unreadNotifications = 0, pendingBookings = 0): NavItem[] {
  if (role === 'parent') {
    return [
      { to: '/dashboard',          icon: <LayoutDashboard className="w-5 h-5" />, label: 'Bosh sahifa'  },
      { to: '/dashboard/search',   icon: <Search          className="w-5 h-5" />, label: 'Enaga izlash' },
      { to: '/dashboard/bookings', icon: <Calendar        className="w-5 h-5" />, label: 'Buyurtmalar', badge: pendingBookings   },
      { to: '/dashboard/messages', icon: <MessageSquare   className="w-5 h-5" />, label: 'Xabarlar'     },
      { to: '/dashboard/notifications', icon: <Bell       className="w-5 h-5" />, label: 'Bildirishnomalar', badge: unreadNotifications },
      { to: '/dashboard/my-reviews', icon: <Star          className="w-5 h-5" />, label: 'Mening reytingim' },
      { to: '/dashboard/referral',  icon: <Gift           className="w-5 h-5" />, label: 'Referal'      },
      { to: '/dashboard/support',  icon: <LifeBuoy        className="w-5 h-5" />, label: 'Yordam'       },
      { to: '/dashboard/profile',  icon: <Settings        className="w-5 h-5" />, label: 'Profil'       },
    ];
  }
  if (role === 'nanny') {
    return [
      { to: '/dashboard',           icon: <LayoutDashboard className="w-5 h-5" />, label: 'Bosh sahifa'   },
      { to: '/dashboard/bookings',  icon: <Calendar        className="w-5 h-5" />, label: 'Buyurtmalar', badge: pendingBookings   },
      { to: '/dashboard/schedule',  icon: <Clock           className="w-5 h-5" />, label: 'Ish jadvali'  },
      { to: '/dashboard/earnings',  icon: <TrendingUp      className="w-5 h-5" />, label: 'Daromad'      },
      { to: '/dashboard/messages',  icon: <MessageSquare   className="w-5 h-5" />, label: 'Xabarlar'     },
      { to: '/dashboard/reviews',   icon: <Star            className="w-5 h-5" />, label: 'Sharhlar'     },
      { to: '/dashboard/notifications', icon: <Bell        className="w-5 h-5" />, label: 'Bildirishnomalar', badge: unreadNotifications },
      { to: '/dashboard/pro',        icon: <Crown          className="w-5 h-5" />, label: 'Parvona Pro'  },
      { to: '/dashboard/referral',   icon: <Gift           className="w-5 h-5" />, label: 'Referal'      },
      { to: '/dashboard/support',   icon: <LifeBuoy        className="w-5 h-5" />, label: 'Yordam'       },
      { to: '/dashboard/profile',   icon: <Settings        className="w-5 h-5" />, label: 'Profil'       },
    ];
  }
  if (role === 'admin') {
    return [
      { to: '/admin',              icon: <LayoutDashboard className="w-5 h-5" />, label: 'Bosh sahifa'  },
      { to: '/admin/users',        icon: <Users           className="w-5 h-5" />, label: 'Foydalanuvchilar' },
      { to: '/admin/nannies',      icon: <HeartHandshake  className="w-5 h-5" />, label: 'Enagalar'     },
      { to: '/admin/bookings',     icon: <Calendar        className="w-5 h-5" />, label: 'Buyurtmalar'  },
      { to: '/admin/payments',     icon: <CreditCard      className="w-5 h-5" />, label: 'To\'lovlar'   },
      { to: '/admin/verifications',icon: <ShieldCheck     className="w-5 h-5" />, label: 'Verifikatsiya'},
      { to: '/admin/support',      icon: <LifeBuoy        className="w-5 h-5" />, label: 'Yordam xizmati'},
    ];
  }
  return [];
}

function SidebarContent({ onClose, unreadNotifications = 0, pendingBookings = 0 }: {
  onClose?: () => void;
  unreadNotifications?: number;
  pendingBookings?: number;
}) {
  const { user, djangoUser, role, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = useNavItems(role, unreadNotifications, pendingBookings);

  const displayName  = djangoUser?.name  || user?.displayName || 'Foydalanuvchi';
  const displayPhoto = djangoUser?.photo || user?.photoURL;
  const roleLabel    = role === 'nanny' ? 'Enaga' : role === 'admin' ? 'Admin' : 'Ota-ona';

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-5 pt-5 pb-4">
        <div className="flex items-center gap-2.5">
          <LogoMark className="w-8 h-8" />
          <span className="text-lg font-extrabold tracking-tight text-slate-900">Parvona</span>
        </div>
        {onClose && (
          <button onClick={onClose} aria-label="Menyuni yopish" className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Profile card */}
      <div className="mx-3 mb-4 p-3 bg-brand-50 border border-brand-200/70 rounded-2xl flex items-center gap-3">
        <Avatar src={displayPhoto} name={displayName} size="md" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 truncate">{displayName}</p>
          <p className="text-xs text-brand-700 font-semibold">{roleLabel}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/dashboard' || item.to === '/admin'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-brand-700 text-white shadow-brand-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            {item.icon}
            <span className="flex-1">{item.label}</span>
            {item.badge ? (
              <span className="bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                {item.badge > 99 ? '99+' : item.badge}
              </span>
            ) : null}
          </NavLink>
        ))}
      </nav>

      {/* Logout & Saytga qaytish */}
      <div className="px-3 pb-5 pt-2 border-t border-slate-100 space-y-1">
        <Link
          to="/"
          onClick={onClose}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
        >
          <span>Ommaviy sayt</span>
          <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden />
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Tizimdan chiqish
        </button>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onMobileClose, unreadNotifications, pendingBookings }: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onMobileClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen, onMobileClose]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 h-[100dvh] sticky top-0 bg-white border-r border-slate-200/80">
        <SidebarContent unreadNotifications={unreadNotifications} pendingBookings={pendingBookings} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm"
              onClick={onMobileClose}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              className="relative z-10 w-[82vw] max-w-xs h-full bg-white rounded-r-[2rem] shadow-brand-lg overflow-hidden"
            >
              <SidebarContent onClose={onMobileClose} unreadNotifications={unreadNotifications} pendingBookings={pendingBookings} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
