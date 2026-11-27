import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Search } from 'lucide-react';
import { Logo } from '../components/layout/Logo';

export default function NotFoundPage() {
  return (
    <div className="min-h-[100dvh] bg-slate-50 flex flex-col items-center justify-center px-4 py-16">
      <div className="mb-8">
        <Logo />
      </div>

      <div className="p-2 rounded-[2.25rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10 max-w-md w-full">
        <div className="rounded-[calc(2.25rem-0.5rem)] bg-white border border-slate-200/80 p-8 sm:p-10 text-center shadow-brand-md">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 border border-brand-200/70 text-brand-700 flex items-center justify-center mx-auto mb-5">
            <Compass className="w-7 h-7" strokeWidth={1.75} aria-hidden />
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-700 mb-2">
            404
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Sahifa topilmadi
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Siz qidirgan manzil ko'chirilgan yoki mavjud emas. Bosh sahifadan kerakli xizmatni topishingiz mumkin.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-2.5 justify-center">
            <Link
              to="/"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 px-6 text-sm font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden />
              Bosh sahifa
            </Link>
            <Link
              to="/#xizmat-korsatuvchilar"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 px-5 text-sm font-semibold text-slate-800 transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden />
              Mutaxassislar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
