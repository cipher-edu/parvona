import { Link } from 'react-router-dom';
import { ArrowUpRight, BadgeCheck, MapPin, Star, Video } from 'lucide-react';
import { ServiceArt } from '../../components/ui/ServiceArt';
import type { DisplayNanny } from './types';

/** Kartochka to'liq bosiladi va /provider/:uuid sahifasiga olib boradi */
export function ProviderCard({ p }: { p: DisplayNanny }) {
  const Icon = p.category?.icon;
  return (
    <Link
      to={`/provider/${p.id}`}
      className="group flex flex-col rounded-[2rem] p-1.5 bg-slate-200/50 ring-1 ring-slate-900/5 hover:bg-brand-100/60 hover:ring-brand-300 hover:shadow-brand-md transition-[background-color,box-shadow,transform] duration-300 ease-fluid hover:-translate-y-1"
    >
      <div className="flex flex-col flex-1 bg-white rounded-[calc(2rem-0.375rem)] overflow-hidden border border-slate-200/80">
        {/* Rasm ustida yorliq yo'q — toza ko'rinish */}
        <div className="relative aspect-[4/3] bg-brand-50 overflow-hidden">
          {p.imageUrl ? (
            <img
              src={p.imageUrl}
              alt={p.name}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-fluid"
            />
          ) : (
            <ServiceArt
              slug={p.category?.slug}
              tone={p.category?.tone}
              className="w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ease-fluid"
            />
          )}
        </div>

        <div className="flex flex-col flex-1 p-5 sm:p-6">
          {(p.category || p.videoUrl) && (
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              {p.category && Icon ? (
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold"
                  style={{ background: p.category.tone.bg, color: p.category.tone.ink }}
                >
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.85} aria-hidden />
                  {p.category.label}
                </span>
              ) : <span />}

              {p.videoUrl && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-800 bg-brand-50 border border-brand-200/80 px-2.5 py-1 rounded-lg">
                  <Video className="w-3.5 h-3.5 text-brand-700" strokeWidth={1.8} aria-hidden />
                  Video-intervyu
                </span>
              )}
            </div>
          )}

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-slate-900 leading-snug">
              {p.name}
              {p.isVerified && (
                <BadgeCheck className="inline-block w-[1.1em] h-[1.1em] ml-1.5 -mt-0.5 text-brand-600" aria-label="Tekshirilgan" />
              )}
            </h3>
            <span className="shrink-0 inline-flex items-center gap-1 text-sm font-bold tabular text-slate-800">
              <Star className="w-4 h-4 text-sun-500 fill-sun-400" aria-hidden />
              {p.reviews > 0 ? p.rating.toFixed(1) : 'Yangi'}
              {p.reviews > 0 && <span className="font-normal text-slate-500">({p.reviews})</span>}
            </span>
          </div>

          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600">
            <MapPin className="w-4 h-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden />
            <span className="truncate">{p.locationName || "Hudud ko'rsatilmagan"}</span>
            <span aria-hidden>-</span>
            <span className="shrink-0 font-mono text-xs font-medium text-slate-500">{p.experience}</span>
          </p>

          {p.skills.length > 0 && (
            <ul className="mt-3.5 flex flex-wrap gap-1.5">
              {p.skills.slice(0, 3).map(s => (
                <li key={s} className="text-xs font-medium text-slate-700 bg-slate-100/90 rounded-lg px-2.5 py-1">
                  {s}
                </li>
              ))}
              {p.skills.length > 3 && (
                <li className="text-xs font-medium text-slate-500 px-1.5 py-1">+{p.skills.length - 3}</li>
              )}
            </ul>
          )}

          <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            <p className="text-slate-900">
              <span className="text-[11px] font-medium text-slate-500 block leading-none mb-1">Soatlik narx</span>
              <span className="text-xl font-extrabold tabular">{p.hourlyRateNum.toLocaleString('uz-UZ')}</span>
              <span className="text-sm text-slate-600"> so'm</span>
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 group-hover:text-brand-900">
              <span>Profil</span>
              <span className="w-8 h-8 rounded-full bg-brand-50 border border-brand-200/80 flex items-center justify-center transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-brand-700 group-hover:text-white group-hover:border-brand-700">
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden />
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export function ProviderCardSkeleton() {
  return (
    <div className="rounded-[2rem] p-1.5 bg-slate-200/50 animate-pulse" aria-hidden>
      <div className="bg-white rounded-[calc(2rem-0.375rem)] overflow-hidden border border-slate-200/80">
        <div className="aspect-[4/3] bg-slate-200/80" />
        <div className="p-5 sm:p-6 space-y-3.5">
          <div className="h-5 w-24 bg-slate-100 rounded-lg" />
          <div className="h-5 bg-slate-200 rounded-lg w-2/3" />
          <div className="h-4 bg-slate-100 rounded-lg w-1/2" />
          <div className="flex gap-2">
            <div className="h-6 w-20 bg-slate-100 rounded-lg" />
            <div className="h-6 w-16 bg-slate-100 rounded-lg" />
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="h-7 bg-slate-200 rounded-lg w-1/3" />
            <div className="h-8 w-8 bg-slate-100 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
