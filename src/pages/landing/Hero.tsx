import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { NannyCard } from './NannyCard';
import { MOCK_NANNIES, DisplayNanny } from './types';

interface HeroProps {
  isLoggedIn: boolean;
  onSearchClick: () => void;
  onPrimaryCta: () => void;
}

const PREVIEW_NANNIES = MOCK_NANNIES.slice(0, 2) as DisplayNanny[];
const noop = () => {};

export function Hero({ isLoggedIn, onSearchClick, onPrimaryCta }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-16 lg:pt-24 lg:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100 via-white to-white opacity-50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              Navoiyda ishga tushdi
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Oila a'zolaringiz uchun <span className="text-purple-700">ishonchli parvarish</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              O'zbekistonda birinchi bo'lib ayollarni professional g'amxo'r qilib tayyorlaymiz. Bolalar, qariyalar va maxsus ehtiyojli insonlar uchun malakali yordamchilarni bir zumda toping.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onSearchClick}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all active:scale-95 shadow-purple-lg flex items-center justify-center gap-2 group"
              >
                Enaga izlash
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onPrimaryCta}
                className="bg-white border-2 border-slate-200 hover:border-purple-200 hover:bg-purple-50 text-slate-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all active:scale-95 flex items-center justify-center"
              >
                {isLoggedIn ? 'Shaxsiy kabinet' : "G'amxo'r bo'lish"}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative w-full"
          >
            {/* Real product preview inside a device frame — not a fake screenshot */}
            <div className="relative w-full max-w-[320px] mx-auto aspect-[1/2] bg-slate-900 rounded-[2.5rem] border-[8px] border-slate-900 shadow-2xl overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 z-20 rounded-b-3xl w-1/2 mx-auto"></div>
              <div className="absolute inset-0 bg-slate-50 overflow-hidden flex flex-col">
                <div className="bg-purple-600 pt-12 pb-6 px-5 text-white rounded-b-3xl shadow-purple-sm">
                  <p className="text-purple-200 text-sm">Xush kelibsiz,</p>
                  <h3 className="text-lg font-bold">Kimgadir yordam kerakmi?</h3>
                </div>
                <div className="p-3 space-y-3 flex-1 overflow-y-auto scrollbar-hide">
                  {PREVIEW_NANNIES.map(nanny => (
                    <div key={nanny.id} className="pointer-events-none">
                      <NannyCard nanny={nanny} onSelect={noop} onBook={noop} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating accent badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-1/4 -left-12 bg-white p-3 rounded-2xl shadow-purple-md border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Tasdiqlangan</p>
                <p className="text-sm font-bold text-slate-800">Malakali enaga</p>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -right-8 bg-white p-3 rounded-2xl shadow-purple-md border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Reyting</p>
                <p className="text-sm font-bold text-slate-800">4.9 / 5.0</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
