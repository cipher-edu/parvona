import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/useAuthStore';
import { clearAuthFlow } from '../../../hooks/useAuthFlow';
import { AuthModal } from './AuthModal';
import { RoleSelectModal } from '../modals/RoleSelectModal';

/**
 * Yagona kirish/ro'yxatdan o'tish darvozasi.
 * Landing ham, profil sahifasi ham `useAuthGate().open()` orqali shu modalni ochadi,
 * shuning uchun auth mantig'i bitta joyda.
 */
interface AuthGateValue {
  open: () => void;
}

const AuthGateContext = createContext<AuthGateValue>({ open: () => {} });
export const useAuthGate = () => useContext(AuthGateContext);

export function AuthGateProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const {
    isLoading: authLoading,
    error: authError,
    clearError,
    loginWithGoogle,
    loginWithEmail,
    loginWithEmailOTP,
    loginWithTelegram,
    completeRegister,
    completeTelegramRegister,
    selectRole,
  } = useAuthStore();

  const [isOpen, setIsOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const value = useMemo(() => ({ open }), [open]);

  const afterLogin = () => {
    clearAuthFlow();
    setIsOpen(false);
    const { role } = useAuthStore.getState();
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  const handleGoogle = async () => {
    setIsOpen(false);
    try {
      const { needsRole } = await loginWithGoogle();
      if (needsRole) setRoleOpen(true);
      else { clearAuthFlow(); navigate('/dashboard'); }
    } catch {
      setIsOpen(true);
    }
  };

  const handleTelegram = async (data: Record<string, string | number>) => {
    setIsOpen(false);
    try {
      await loginWithTelegram(data, 'parent');
      afterLogin();
    } catch {
      setIsOpen(true);
    }
  };

  const handleRoleSelect = async (role: 'parent' | 'nanny') => {
    try {
      await selectRole(role);
      setRoleOpen(false);
      navigate(role === 'nanny' ? '/onboarding' : '/dashboard');
    } catch {
      /* xato authError orqali ko'rsatiladi */
    }
  };

  return (
    <AuthGateContext.Provider value={value}>
      {children}

      <AuthModal
        isOpen={isOpen}
        onClose={() => { setIsOpen(false); clearError(); }}
        onGoogleLogin={handleGoogle}
        onTelegramLogin={handleTelegram}
        onEmailLogin={async (email, password) => { await loginWithEmail(email, password); afterLogin(); }}
        onEmailOTPLogin={async (email, otp, role) => { await loginWithEmailOTP(email, otp, role); afterLogin(); }}
        onRegisterComplete={async (email, otp) => {
          await completeRegister(email, otp);
          clearAuthFlow(); setIsOpen(false); navigate('/dashboard');
        }}
        onRegisterTelegramComplete={async (token, otp) => {
          await completeTelegramRegister(token, otp);
          clearAuthFlow(); setIsOpen(false); navigate('/dashboard');
        }}
        authLoading={authLoading}
        authError={authError}
        clearError={clearError}
      />

      <RoleSelectModal isOpen={roleOpen} onSelect={handleRoleSelect} />
    </AuthGateContext.Provider>
  );
}
