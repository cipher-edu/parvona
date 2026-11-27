import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getLatestReviews } from '../../api/reviews';
import type { Review } from '../../api/types';
import { useAuthGate } from './auth/AuthGate';
import { Hero } from './Hero';
import { ProvidersSection } from './ProvidersSection';
import { MapSection } from './MapSection';
import type { DisplayNanny } from './types';
import {
  CategoriesSection,
  AdvantagesSection,
  HowItWorksSection,
  PricingSection,
  RoadmapSection,
  ReviewsSection,
  BecomeProviderSection,
  FaqSection,
} from './sections';

/**
 * Bosh sahifa. Qobiq (header/footer/auth) PublicLayout'da.
 * Filtr holati URL'da: /?xizmat=uy-tozalash&q=Navoiy - havola ulashsa bo'ladi.
 */
export default function LandingPage() {
  const { open: openAuth } = useAuthGate();
  const [params, setParams] = useSearchParams();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [total, setTotal] = useState(0);
  const [providers, setProviders] = useState<DisplayNanny[]>([]);

  const service = params.get('xizmat') ?? '';
  const query   = params.get('q') ?? '';

  useEffect(() => {
    document.title = 'Parvona (enagam.uz) - uyingiz uchun tekshirilgan yordamchilar';
    getLatestReviews(6).then(setReviews).catch(() => {});
  }, []);

  const scrollToProviders = () =>
    requestAnimationFrame(() =>
      document.getElementById('xizmat-korsatuvchilar')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    );

  const update = useCallback((next: { service?: string; query?: string }) => {
    setParams(prev => {
      const p = new URLSearchParams(prev);
      if (next.service !== undefined) next.service ? p.set('xizmat', next.service) : p.delete('xizmat');
      if (next.query   !== undefined) next.query   ? p.set('q', next.query)        : p.delete('q');
      return p;
    }, { replace: true, preventScrollReset: true });
  }, [setParams]);

  return (
    <>
      <Hero
        providerCount={total}
        featuredProviders={providers}
        onSearch={(s, q) => { update({ service: s, query: q }); scrollToProviders(); }}
        onBecomeProvider={openAuth}
      />
      <CategoriesSection onPick={slug => { update({ service: slug }); scrollToProviders(); }} />
      <ProvidersSection
        service={service}
        query={query}
        onChange={update}
        onTotal={setTotal}
        onProvidersChange={setProviders}
      />
      <MapSection nannies={providers} />
      <AdvantagesSection />
      <HowItWorksSection onBecomeProvider={openAuth} />
      <PricingSection />
      <RoadmapSection />
      <ReviewsSection reviews={reviews} />
      <BecomeProviderSection onStart={openAuth} />
      <FaqSection />
    </>
  );
}
