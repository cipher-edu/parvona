import { Link } from 'react-router-dom';

/** Parvona = kapalak. Oddiy, ikki qanotli belgi. */
export function LogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label="Parvona">
      <rect width="40" height="40" rx="11" fill="var(--color-brand-700)" />
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="10.25" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" />
      <path d="M20 21c-2.2-5.6-6.8-8.4-11-7.6-.9 4.6 1.6 9.6 6.2 10.9 2.2.6 3.9-.1 4.8-1.8V21Z" fill="#fff" />
      <path d="M20 21c2.2-5.6 6.8-8.4 11-7.6.9 4.6-1.6 9.6-6.2 10.9-2.2.6-3.9-.1-4.8-1.8V21Z" fill="var(--color-brand-200)" />
      <path d="M20 22.5c-1.6 2.6-1.4 5.6.4 8 .9-1.8.9-4.4-.4-8Z" fill="#fff" opacity=".92" />
    </svg>
  );
}

export function Logo({ light = false, showTag = false }: { light?: boolean; showTag?: boolean }) {
  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-offset-4 shrink-0"
      aria-label="Parvona, bosh sahifa"
    >
      <span className="inline-flex transition-transform duration-300 ease-fluid group-hover:rotate-3 group-hover:scale-105">
        <LogoMark className="w-9 h-9 sm:w-10 sm:h-10 shadow-brand-sm rounded-[11px]" />
      </span>
      <span className="flex items-center gap-2">
        <span className={`text-lg sm:text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
          Parvona
        </span>
        {showTag && (
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-brand-50 text-brand-800 border border-brand-200/80">
            enagam.uz
          </span>
        )}
      </span>
    </Link>
  );
}
