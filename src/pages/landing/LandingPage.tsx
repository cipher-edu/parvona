import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getNannies, getNannyReviews } from '../../api/nannies';
import { createBooking } from '../../api/bookings';
import { getLatestReviews } from '../../api/reviews';
import { Review } from '../../api/types';
import { useAuthStore } from '../../store/useAuthStore';
import { clearAuthFlow } from '../../hooks/useAuthFlow';

import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { TrustStrip } from './TrustStrip';
import { NannySearchSection } from './NannySearchSection';
import { FeaturesSection } from './FeaturesSection';
import { AdvantagesSection } from './AdvantagesSection';
import { HowItWorksSection } from './HowItWorksSection';
import { MapSection } from './MapSection';
import { TestimonialsSection } from './TestimonialsSection';
import { RoadmapSection } from './RoadmapSection';
import { CTASection } from './CTASection';
import { Footer } from './Footer';
import { AuthModal } from './auth/AuthModal';
import { NannyProfileModal } from './modals/NannyProfileModal';
import { BookingModal } from './modals/BookingModal';
import { RoleSelectModal } from './modals/RoleSelectModal';
import {
  DisplayNanny,
  NannyFilterState,
  DEFAULT_FILTER,
  BookingFormState,
  DEFAULT_BOOKING_FORM,
  nannyFromApi,
} from './types';

export default function LandingPage() {
  const navigate = useNavigate();

  // ─── Zustand auth store ────────────────────────────────────────────────────
  const {
    firebaseUser: user,
    djangoUser,
    role: userRole,
    isAuthReady,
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
    logout: storeLogout,
  } = useAuthStore();

  // Kirgan foydalanuvchi ma'lumotlari (Firebase yoki Django)
  const isLoggedIn = !!user || !!djangoUser;
  const displayName = djangoUser?.name || user?.displayName || 'Foydalanuvchi';
  const displayPhoto = djangoUser?.photo || user?.photoURL || null;

  // ─── UI state ─────────────────────────────────────────────────────────────
  const [selectedNanny, setSelectedNanny] = useState<DisplayNanny | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isRoleSelectModalOpen, setIsRoleSelectModalOpen] = useState(false);

  // ─── Nannies from API ──────────────────────────────────────────────────────
  const [apiNannies, setApiNannies] = useState<DisplayNanny[]>([]);
  const [totalNannies, setTotalNannies] = useState(0);
  const [apiNanniesLoading, setApiNanniesLoading] = useState(false);
  const nannySearchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nannyLoadCtrl = useRef<AbortController | null>(null);

  const [nannyFilter, setNannyFilter] = useState<NannyFilterState>(DEFAULT_FILTER);
  const [filterDraft, setFilterDraft] = useState<NannyFilterState>(DEFAULT_FILTER);
  const [nannyPage, setNannyPage] = useState(1);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  // ─── Reviews for selected nanny ────────────────────────────────────────────
  const [selectedNannyReviews, setSelectedNannyReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

  // ─── Latest reviews for landing page ──────────────────────────────────────
  const [landingReviews, setLandingReviews] = useState<Review[]>([]);
  const [landingReviewsLoading, setLandingReviewsLoading] = useState(true);

  // ─── Booking modal ─────────────────────────────────────────────────────────
  const [bookingNanny, setBookingNanny] = useState<DisplayNanny | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingFormState>(DEFAULT_BOOKING_FORM);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');

  // ─── Load nannies from API (debounced 350ms) ──────────────────────────────
  const loadNannies = useCallback((f?: NannyFilterState, page = 1) => {
    if (nannySearchTimer.current) clearTimeout(nannySearchTimer.current);
    nannySearchTimer.current = setTimeout(async () => {
    nannyLoadCtrl.current?.abort();
    const ctrl = new AbortController();
    nannyLoadCtrl.current = ctrl;

    setApiNanniesLoading(true);
    try {
      const params: Record<string, string | number | boolean | undefined | null> = {
        page,
        page_size: 9,
        ordering: f?.ordering || '-rating',
      };
      if (f?.search)                       params.search      = f.search;
      if (f?.skill)                        params.skill       = f.skill;
      if (f?.minRate && +f.minRate > 0)    params.min_rate    = +f.minRate;
      if (f?.maxRate && +f.maxRate > 0)    params.max_rate    = +f.maxRate;
      if (f?.minRating && f.minRating > 0) params.min_rating  = f.minRating;
      if (f?.minExp && f.minExp > 0)       params.min_exp     = f.minExp;
      if (f?.isVerified)                   params.is_verified = true;
      if (f?.lat && f?.lon) {
        params.lat       = f.lat;
        params.lon       = f.lon;
        params.radius_km = f.radiusKm || 10;
      }

      const res = await getNannies(
        params as import('../../api/types').NannyListParams,
        ctrl.signal,
      );
      setApiNannies((res.results || []).map(nannyFromApi));
      setTotalNannies(res.count || 0);
    } catch (e: unknown) {
      if (e instanceof DOMException && e.name === 'AbortError') return;
      setApiNannies([]);
    } finally {
      setApiNanniesLoading(false);
    }
    }, 350);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadNannies(DEFAULT_FILTER);
    return () => { nannyLoadCtrl.current?.abort(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadNannies]);

  useEffect(() => {
    getLatestReviews(6)
      .then(setLandingReviews)
      .catch(() => {})
      .finally(() => setLandingReviewsLoading(false));
  }, []);

  // ─── Load reviews when nanny profile opens ─────────────────────────────────
  useEffect(() => {
    if (!selectedNanny?.apiId) {
      setSelectedNannyReviews([]);
      return;
    }
    setReviewsLoading(true);
    getNannyReviews(selectedNanny.apiId)
      .then(res => setSelectedNannyReviews(res.results || []))
      .catch(() => setSelectedNannyReviews([]))
      .finally(() => setReviewsLoading(false));
  }, [selectedNanny?.apiId]);

  // ─── Auth handlers ─────────────────────────────────────────────────────────
  const handleLogin = async () => {
    setIsAuthModalOpen(false);
    try {
      const { needsRole } = await loginWithGoogle();
      if (needsRole) setIsRoleSelectModalOpen(true);
      else { clearAuthFlow(); navigate('/dashboard'); }
    } catch {
      setIsAuthModalOpen(true);
    }
  };

  const handleTelegramLogin = async (data: Record<string, string | number>) => {
    setIsAuthModalOpen(false);
    try {
      await loginWithTelegram(data, 'parent');
      clearAuthFlow();
      const { role } = useAuthStore.getState();
      navigate(role === 'admin' ? '/admin' : '/dashboard');
    } catch {
      setIsAuthModalOpen(true);
    }
  };

  const handleRoleSelect = async (role: 'parent' | 'nanny') => {
    try {
      await selectRole(role);
      setIsRoleSelectModalOpen(false);
      navigate(role === 'nanny' ? '/onboarding' : '/dashboard');
    } catch {
      // xato authError orqali ko'rsatiladi
    }
  };

  const handleLogout = async () => {
    await storeLogout();
  };

  // ─── Booking ───────────────────────────────────────────────────────────────
  const handleCreateBooking = async () => {
    if (!bookingNanny?.nannyUserId || !djangoUser) return;
    setBookingLoading(true);
    setBookingError('');
    try {
      await createBooking({
        nanny_id:      bookingNanny.nannyUserId,
        start_date:    bookingForm.start_date,
        end_date:      bookingForm.is_trial ? bookingForm.start_date : bookingForm.end_date,
        hours_per_day: bookingForm.is_trial ? 1 : bookingForm.hours_per_day,
        address:       bookingForm.address,
        notes:         bookingForm.notes,
        is_trial:      bookingForm.is_trial,
      });
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingNanny(null);
        setBookingSuccess(false);
        setBookingForm(DEFAULT_BOOKING_FORM);
      }, 2000);
    } catch (err: unknown) {
      setBookingError(err instanceof Error ? err.message : 'Buyurtmani saqlashda xato yuz berdi');
    } finally {
      setBookingLoading(false);
    }
  };

  // ─── Filter helpers ────────────────────────────────────────────────────────
  const resetFilter = () => {
    setFilterDraft(DEFAULT_FILTER);
    setNannyFilter(DEFAULT_FILTER);
    setNannyPage(1);
    loadNannies(DEFAULT_FILTER, 1);
  };

  const handleGeoLocate = () => {
    if (!navigator.geolocation) {
      setGeoError('Brauzer geolokatsiyani qo\'llab-quvvatlamaydi');
      return;
    }
    setGeoLoading(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const next = { ...filterDraft, lat: coords.latitude, lon: coords.longitude };
        setFilterDraft(next);
        setNannyFilter(next);
        setNannyPage(1);
        loadNannies(next, 1);
        setGeoLoading(false);
      },
      () => {
        setGeoError('Joylashuv aniqlanmadi. Ruxsat bering.');
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const goToPage = (p: number) => {
    setNannyPage(p);
    loadNannies(nannyFilter, p);
    document.getElementById('enagalar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Debounced search inside filter draft
  const handleDraftSearch = (value: string) => {
    const next = { ...filterDraft, search: value };
    setFilterDraft(next);
    if (nannySearchTimer.current) clearTimeout(nannySearchTimer.current);
    nannySearchTimer.current = setTimeout(() => {
      setNannyFilter(next);
      setNannyPage(1);
      loadNannies(next, 1);
    }, 350);
  };

  // Active filter count (for badge)
  const activeFilterCount = [
    filterDraft.skill,
    filterDraft.minRate,
    filterDraft.maxRate,
    filterDraft.minRating > 0,
    filterDraft.minExp > 0,
    filterDraft.isVerified,
    filterDraft.ordering !== '-rating',
    filterDraft.lat !== null,
  ].filter(Boolean).length;

  const goToDashboard = () => navigate(userRole === 'admin' ? '/admin' : '/dashboard');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-purple-200 selection:text-purple-900">
      <Navbar
        isAuthReady={isAuthReady}
        isLoggedIn={isLoggedIn}
        displayName={displayName}
        displayPhoto={displayPhoto}
        userRole={userRole}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onGoToDashboard={goToDashboard}
      />

      <main className="pt-16">
        <Hero
          isLoggedIn={isLoggedIn}
          onSearchClick={() => document.getElementById('enagalar')?.scrollIntoView({ behavior: 'smooth' })}
          onPrimaryCta={() => isLoggedIn ? navigate('/dashboard') : setIsAuthModalOpen(true)}
        />
        <TrustStrip totalNannies={totalNannies} />

        <NannySearchSection
          apiNannies={apiNannies}
          totalNannies={totalNannies}
          apiNanniesLoading={apiNanniesLoading}
          filterDraft={filterDraft}
          setFilterDraft={setFilterDraft}
          setNannyFilter={setNannyFilter}
          setNannyPage={setNannyPage}
          loadNannies={loadNannies}
          handleDraftSearch={handleDraftSearch}
          resetFilter={resetFilter}
          activeFilterCount={activeFilterCount}
          nannyPage={nannyPage}
          geoLoading={geoLoading}
          geoError={geoError}
          handleGeoLocate={handleGeoLocate}
          goToPage={goToPage}
          isAuthenticated={!!djangoUser}
          onSelectNanny={setSelectedNanny}
          onBookNanny={setBookingNanny}
          onRequireAuth={() => setIsAuthModalOpen(true)}
        />

        <FeaturesSection />
        <AdvantagesSection />
        <HowItWorksSection />
        <MapSection nannies={apiNannies} />
        <TestimonialsSection reviews={landingReviews} loading={landingReviewsLoading} />
        <RoadmapSection />
        <CTASection />
      </main>

      <NannyProfileModal
        nanny={selectedNanny}
        onClose={() => setSelectedNanny(null)}
        reviews={selectedNannyReviews}
        reviewsLoading={reviewsLoading}
        isAuthenticated={!!djangoUser}
        onRequireAuth={() => setIsAuthModalOpen(true)}
        onBook={setBookingNanny}
        onMessage={() => navigate('/dashboard/messages')}
      />

      {/* Mobile Fixed Bottom Panel */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => document.getElementById('enagalar')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3.5 rounded-xl text-base font-semibold transition-all shadow-purple-lg flex items-center justify-center gap-2 group"
        >
          <Search className="w-5 h-5" />
          Enaga izlash
        </button>
      </div>

      <Footer />

      <BookingModal
        nanny={bookingNanny}
        form={bookingForm}
        setForm={setBookingForm}
        loading={bookingLoading}
        success={bookingSuccess}
        error={bookingError}
        onClose={() => { setBookingNanny(null); setBookingError(''); setBookingSuccess(false); }}
        onSubmit={handleCreateBooking}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => { setIsAuthModalOpen(false); clearError(); }}
        onGoogleLogin={handleLogin}
        onTelegramLogin={handleTelegramLogin}
        onEmailLogin={async (email, password) => {
          await loginWithEmail(email, password);
          clearAuthFlow();
          setIsAuthModalOpen(false);
          const { role } = useAuthStore.getState();
          navigate(role === 'admin' ? '/admin' : '/dashboard');
        }}
        onEmailOTPLogin={async (email, otp, role) => {
          await loginWithEmailOTP(email, otp, role);
          clearAuthFlow();
          setIsAuthModalOpen(false);
          const { role: userRole } = useAuthStore.getState();
          navigate(userRole === 'admin' ? '/admin' : '/dashboard');
        }}
        onRegisterComplete={async (email, otp) => {
          await completeRegister(email, otp);
          clearAuthFlow();
          setIsAuthModalOpen(false);
          navigate('/dashboard');
        }}
        onRegisterTelegramComplete={async (reg_token, otp) => {
          await completeTelegramRegister(reg_token, otp);
          clearAuthFlow();
          setIsAuthModalOpen(false);
          navigate('/dashboard');
        }}
        authLoading={authLoading}
        authError={authError}
        clearError={clearError}
      />

      <RoleSelectModal
        isOpen={isRoleSelectModalOpen}
        onSelect={handleRoleSelect}
      />
    </div>
  );
}
