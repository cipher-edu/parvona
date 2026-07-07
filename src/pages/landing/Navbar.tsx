import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeartHandshake, Menu, X } from 'lucide-react';

interface NavbarProps {
  isAuthReady: boolean;
  isLoggedIn: boolean;
  displayName: string;
  displayPhoto: string | null;
  userRole: 'parent' | 'nanny' | 'admin' | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onGoToDashboard: () => void;
}

const NAV_LINKS = [
  { href: '#imkoniyatlar', label: 'Imkoniyatlar' },
  { href: '#afzalliklar', label: 'Afzalliklar' },
  { href: '#qanday-ishlaydi', label: "Qanday ishlaydi?" },
  { href: '#kelajak', label: 'Kelajak rejalar' },
];

export function Navbar({ isAuthReady, isLoggedIn, displayName, displayPhoto, userRole, onOpenAuth, onLogout, onGoToDashboard }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-purple-900">Parvona</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">
                {link.label}
              </a>
            ))}

            {isAuthReady && !isLoggedIn && (
              <button
                onClick={onOpenAuth}
                className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors active:scale-95 shadow-purple-sm"
              >
                Kirish
              </button>
            )}

            {isAuthReady && isLoggedIn && (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  {displayPhoto ? (
                    <img
                      src={displayPhoto}
                      alt="Profile"
                      className="w-10 h-10 rounded-full border-2 border-purple-200 object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full border-2 border-purple-200 bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-sm">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-purple-md border border-slate-100 overflow-hidden z-50"
                    >
                      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center gap-3">
                        {displayPhoto ? (
                          <img src={displayPhoto} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-sm shrink-0">
                            {displayName.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{displayName}</p>
                          <p className="text-xs text-slate-500 truncate">{userRole === 'nanny' ? 'Enaga' : userRole === 'parent' ? 'Ota-ona' : 'Foydalanuvchi'}</p>
                        </div>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => { onGoToDashboard(); setIsUserMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-purple-50 hover:text-purple-700 transition-colors"
                        >
                          Shaxsiy kabinet
                        </button>
                        <button
                          onClick={() => { onLogout(); setIsUserMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Tizimdan chiqish
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-purple-600 focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1 shadow-lg overflow-hidden"
          >
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-purple-600 hover:bg-purple-50">
                {link.label}
              </a>
            ))}

            {isAuthReady && !isLoggedIn && (
              <button
                onClick={() => { setIsMenuOpen(false); onOpenAuth(); }}
                className="w-full mt-4 bg-purple-600 text-white px-5 py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Kirish
              </button>
            )}
            {isAuthReady && isLoggedIn && (
              <div className="mt-4 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3 px-3 mb-4">
                  {displayPhoto ? (
                    <img
                      src={displayPhoto}
                      alt="Profile"
                      className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-purple-100 border border-slate-200 flex items-center justify-center text-purple-700 font-bold text-sm">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-900">{displayName}</p>
                    <p className="text-xs text-slate-500">{userRole === 'nanny' ? 'Enaga' : userRole === 'parent' ? 'Ota-ona' : ''}</p>
                  </div>
                </div>
                <button
                  onClick={() => { onGoToDashboard(); setIsMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:text-purple-600 hover:bg-purple-50 rounded-md"
                >
                  Shaxsiy kabinet
                </button>
                <button
                  onClick={() => { setIsMenuOpen(false); onLogout(); }}
                  className="w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-md mt-1"
                >
                  Tizimdan chiqish
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
