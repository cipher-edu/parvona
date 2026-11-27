import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Briefcase, Link2, MapPin, MessageCircle, Star } from 'lucide-react';
import { getNannyById, getNannyReviews } from '../../api/nannies';
import type { Review } from '../../api/types';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from '../../components/ui/Toast';
import { Avatar } from '../../components/ui/Avatar';
import { ServiceArt } from '../../components/ui/ServiceArt';
import { InterviewVideoPlayer } from '../landing/InterviewVideoPlayer';
import { nannyFromApi, type DisplayNanny } from '../landing/types';
import { AvailabilityCalendar } from './AvailabilityCalendar';
import { BookingPanel } from './BookingPanel';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return isNaN(d.getTime()) ? '' : d.toLocaleDateString('ru-RU'); // dd.mm.yyyy
};

function ProfileSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-[1fr_26rem] gap-10 animate-pulse" aria-busy="true" aria-label="Yuklanmoqda">
      <div className="space-y-6">
        <div className="h-5 w-32 bg-slate-200 rounded-lg" />
        <div className="flex gap-6"><div className="w-36 h-36 rounded-3xl bg-slate-200" /><div className="flex-1 space-y-3 pt-2"><div className="h-8 bg-slate-200 rounded-lg w-2/3" /><div className="h-4 bg-slate-100 rounded-lg w-1/2" /></div></div>
        <div className="aspect-video rounded-3xl bg-slate-200" />
        <div className="h-32 rounded-3xl bg-slate-100" />
      </div>
      <div className="h-[34rem] rounded-3xl bg-slate-100" />
    </div>
  );
}

function NotFound({ message }: { message: string }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-28 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Profil topilmadi</h1>
      <p className="mt-3 text-slate-600">{message}</p>
      <Link to="/#xizmat-korsatuvchilar" className="mt-8 inline-flex h-12 items-center rounded-xl bg-brand-700 px-6 font-semibold text-white hover:bg-brand-800">
        Mutaxassislar ro'yxatiga qaytish
      </Link>
    </div>
  );
}

/** /provider/:id — har bir mutaxassisning alohida, ulashsa bo'ladigan sahifasi (id = profil UUID) */
export default function ProviderPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const djangoUser = useAuthStore(s => s.djangoUser);

  const [p, setP]             = useState<DisplayNanny | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [busy, setBusy]       = useState<Set<string>>(new Set());

  const onBusy = useCallback((s: Set<string>) => setBusy(s), []);

  useEffect(() => {
    if (!UUID_RE.test(id)) { setError("Havola noto'g'ri."); setLoading(false); return; }
    let alive = true;
    setLoading(true);
    setError('');
    getNannyById(id)
      .then(n => { if (alive) setP(nannyFromApi(n)); })
      .catch(e => alive && setError(e instanceof Error && /404|topilmadi|not found/i.test(e.message) ? "Bunday profil mavjud emas yoki o'chirilgan." : "Profilni yuklab bo'lmadi. Keyinroq urinib ko'ring."))
      .finally(() => alive && setLoading(false));
    getNannyReviews(id).then(r => alive && setReviews(r.results || [])).catch(() => {});
    return () => { alive = false; };
  }, [id]);

  useEffect(() => {
    if (p) document.title = `${p.name}${p.category ? ` - ${p.category.label}` : ''} | Parvona`;
  }, [p]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Havola nusxalandi');
    } catch {
      toast.error("Nusxalab bo'lmadi");
    }
  };

  if (loading) return <ProfileSkeleton />;
  if (error || !p) return <NotFound message={error || "Profil topilmadi."} />;

  const Icon = p.category?.icon;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 pb-28 lg:pb-12">
      <button
        onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/#xizmat-korsatuvchilar'))}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6 -ml-1 px-1 py-1 rounded-lg"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden /> Orqaga
      </button>

      <div className="grid lg:grid-cols-[1fr_26rem] gap-10 lg:gap-14 items-start">
        <div className="min-w-0 space-y-10">
          {/* Sarlavha */}
          <header className="p-2 rounded-[2.25rem] bg-brand-900/[0.04] ring-1 ring-brand-900/10">
            <div className="rounded-[calc(2.25rem-0.5rem)] bg-white border border-slate-200/80 p-5 sm:p-6 flex flex-col sm:flex-row gap-6 shadow-brand-sm">
              <div className="w-full sm:w-44 aspect-square sm:h-44 rounded-2xl overflow-hidden bg-brand-50 shrink-0 relative ring-1 ring-black/5">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <ServiceArt slug={p.category?.slug} tone={p.category?.tone} className="absolute inset-0 w-full h-full" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                {p.category && Icon && (
                  <p className="inline-flex items-center gap-2 text-xs font-semibold text-brand-800 bg-brand-100 rounded-full px-3 py-1">
                    <Icon className="w-3.5 h-3.5" aria-hidden />{p.category.label}
                  </p>
                )}
                <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-tight text-slate-900">
                  {p.name}
                  {p.isVerified && <BadgeCheck className="inline-block w-[0.8em] h-[0.8em] ml-2 -mt-1 text-brand-600" aria-label="Tekshirilgan profil" />}
                </h1>
                <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-slate-700 text-sm">
                  <div className="flex items-center gap-2"><dt className="sr-only">Reyting</dt>
                    <dd className="inline-flex items-center gap-1.5 font-semibold tabular">
                      <Star className="w-4 h-4 text-sun-500 fill-sun-400" aria-hidden />
                      {p.reviews > 0 ? <>{p.rating.toFixed(1)} <span className="font-normal text-slate-500">({p.reviews} sharh)</span></> : 'Hali sharh yo\'q'}
                    </dd>
                  </div>
                  {p.locationName && (
                    <div className="flex items-center gap-2"><dt className="sr-only">Hudud</dt><dd className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4 text-slate-400" aria-hidden />{p.locationName}</dd></div>
                  )}
                  <div className="flex items-center gap-2"><dt className="sr-only">Tajriba</dt><dd className="inline-flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-slate-400" aria-hidden />{p.experience} tajriba</dd></div>
                  {p.age && <div><dt className="sr-only">Yosh</dt><dd>{p.age} yosh</dd></div>}
                </dl>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={copyLink} className="h-10 px-4 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 inline-flex items-center gap-2 hover:border-brand-300 hover:bg-brand-50 transition-colors">
                    <Link2 className="w-4 h-4" aria-hidden /> Havolani nusxalash
                  </button>
                  {djangoUser && (
                    <button onClick={() => navigate('/dashboard/messages')} className="h-10 px-4 rounded-full border border-slate-300 bg-white text-sm font-semibold text-slate-700 inline-flex items-center gap-2 hover:border-brand-300 hover:bg-brand-50 transition-colors">
                      <MessageCircle className="w-4 h-4" aria-hidden /> Xabarlar
                    </button>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Video */}
          {p.videoUrl && (
            <section aria-labelledby="video-h">
              <h2 id="video-h" className="text-xl font-bold text-slate-900 mb-4">Video-intervyu</h2>
              <div className="rounded-3xl overflow-hidden">
                <InterviewVideoPlayer src={p.videoUrl} poster={p.imageUrl || ''} title={p.name} />
              </div>
            </section>
          )}

          {/* Haqida */}
          <section aria-labelledby="about-h">
            <h2 id="about-h" className="text-xl font-bold text-slate-900 mb-3">Haqida</h2>
            {p.bio ? (
              <p className="text-slate-700 leading-relaxed whitespace-pre-line max-w-prose">{p.bio}</p>
            ) : (
              <p className="text-slate-500">Mutaxassis hali o'zi haqida yozmagan.</p>
            )}
            {p.skills.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.skills.map(s => (
                  <li key={s} className="text-sm font-medium text-slate-800 bg-white border border-slate-200 rounded-lg px-3 py-1.5">{s}</li>
                ))}
              </ul>
            )}
          </section>

          {/* Jadval */}
          <section aria-labelledby="cal-h">
            <h2 id="cal-h" className="text-xl font-bold text-slate-900 mb-4">Bo'sh kunlar</h2>
            <AvailabilityCalendar providerUserId={p.nannyUserId} onBusyChange={onBusy} />
          </section>

          {/* Sharhlar */}
          <section aria-labelledby="rev-h">
            <h2 id="rev-h" className="text-xl font-bold text-slate-900 mb-4">Sharhlar {reviews.length > 0 && <span className="text-slate-500 font-medium tabular">({reviews.length})</span>}</h2>
            {reviews.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-slate-600">
                Hozircha sharh yo'q. Sharhni faqat yakunlangan buyurtma egasi qoldira oladi.
              </p>
            ) : (
              <ul className="space-y-4">
                {reviews.map(r => (
                  <li key={r.id} className="rounded-2xl bg-white border border-slate-200 p-5">
                    <div className="flex items-center gap-3">
                      <Avatar src={r.author.photo} name={r.author.name} size="md" />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-900 truncate">{r.author.name}</p>
                        <p className="text-xs text-slate-500 tabular">{fmtDate(r.created_at)}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold tabular" aria-label={`Baho ${r.rating} / 5`}>
                        <Star className="w-4 h-4 text-sun-500 fill-sun-400" aria-hidden />{r.rating}
                      </span>
                    </div>
                    {r.text && <p className="mt-3 text-slate-700 leading-relaxed">{r.text}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Buyurtma paneli */}
        <aside className="lg:sticky lg:top-24" aria-label="Buyurtma berish">
          <BookingPanel provider={p} busyDays={busy} />
        </aside>
      </div>

      {/* Mobil: pastki panel */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-4">
        <p className="leading-tight">
          <span className="block text-xs text-slate-500">Narxi</span>
          <span className="text-lg font-extrabold tabular">{p.hourlyRateNum.toLocaleString('uz-UZ')}</span>
          <span className="text-sm text-slate-600"> so'm/soat</span>
        </p>
        <button
          onClick={() => document.getElementById('buyurtma')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="h-12 px-6 rounded-xl bg-brand-700 text-white font-semibold active:scale-[0.98] transition-transform"
        >
          Buyurtma berish
        </button>
      </div>
    </div>
  );
}
