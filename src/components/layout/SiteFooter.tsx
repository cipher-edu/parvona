import { ArrowUpRight, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { SERVICE_CATEGORIES } from '../../config/services';
import { useAuthGate } from '../../pages/landing/auth/AuthGate';

export function SiteFooter() {
  const { open: openAuth } = useAuthGate();

  return (
    <footer className="relative overflow-hidden bg-brand-950 text-brand-100 pt-16 sm:pt-20 pb-28 md:pb-14 grain">
      {/* Chuqur qirollik binafsha atmosfera yorug'ligi */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60"
        style={{
          background:
            'radial-gradient(48rem 18rem at 20% 0%, rgba(124, 58, 237, 0.28), transparent 70%), radial-gradient(36rem 16rem at 85% 0%, rgba(245, 158, 11, 0.08), transparent 70%)',
        }}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.15fr]">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-5 text-brand-200/80 leading-relaxed text-[15px]">
              Oila va uy uchun tekshirilgan yordamchilar: enaga, uy tozalash, qariyalar parvarishi, oshpaz va repetitorlik xizmatlari.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] border border-white/10 px-3.5 py-1.5 text-xs font-medium text-brand-200">
                <MapPin className="w-3.5 h-3.5 text-brand-300" strokeWidth={1.75} aria-hidden />
                Navoiy va O'zbekiston bo'ylab
              </span>
              <span className="inline-flex items-center rounded-full bg-white/[0.06] border border-white/10 px-3 py-1.5 text-xs font-medium text-brand-200">
                enagam.uz / parvona.uz
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Xizmatlar</h3>
            <ul className="space-y-2.5 text-[15px]">
              {SERVICE_CATEGORIES.map(c => (
                <li key={c.slug}>
                  <a
                    href={`/?xizmat=${c.slug}#xizmat-korsatuvchilar`}
                    className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Platforma</h3>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <a href="/#xarita" className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded">
                  Hududiy xarita
                </a>
              </li>
              <li>
                <a href="/#afzalliklar" className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded">
                  Afzalliklar va ishonch
                </a>
              </li>
              <li>
                <a href="/#qanday-ishlaydi" className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded">
                  Qanday ishlaydi
                </a>
              </li>
              <li>
                <a href="/#narx" className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded">
                  Narx qanday shakllanadi
                </a>
              </li>
              <li>
                <a href="/#kelajak" className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded">
                  Kelajak rejalar
                </a>
              </li>
              <li>
                <a href="/#savollar" className="text-brand-200/80 hover:text-white transition-colors focus-visible:outline-brand-300 rounded">
                  Savollar
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white/[0.06] border border-white/10 p-5 sm:p-6 self-start">
            <h3 className="text-base font-bold text-white">G'amxo'rlar va mutaxassislar uchun</h3>
            <p className="mt-2 text-sm text-brand-200/80 leading-relaxed">
              O'z soatlik narxingiz va qulay jadvalingiz bilan oilalarga yordam bering.
            </p>
            <button
              onClick={openAuth}
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-white text-brand-950 hover:bg-brand-100 pl-4 pr-1.5 py-1.5 text-sm font-semibold active:scale-[0.98] transition-[background-color,transform] focus-visible:outline-brand-300"
            >
              <span>Hisob ochish</span>
              <span className="w-7 h-7 rounded-full bg-brand-950/10 flex items-center justify-center transition-transform duration-300 ease-fluid group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-brand-200/65">
          <p>&copy; {new Date().getFullYear()} Parvona (enagam.uz). Barcha huquqlar himoyalangan.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/#afzalliklar" className="hover:text-brand-100 transition-colors focus-visible:outline-brand-300 rounded">
              Xavfsizlik mezonlari
            </a>
            <a href="/#savollar" className="hover:text-brand-100 transition-colors focus-visible:outline-brand-300 rounded">
              Foydalanish tartibi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
