import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UserPlus,
  Video,
  BrainCircuit,
  ShieldCheck,
  UserCheck,
  GraduationCap,
  Search,
  Wallet,
} from 'lucide-react';

const PARENT_STEPS = [
  { icon: UserPlus, title: "1. Ro'yxatdan o'tish", desc: "Platformada ro'yxatdan o'ting va o'z talablaringizni kiriting." },
  { icon: Video, title: '2. Video-intervyu', desc: "Nomzodlarning 30 soniyali video-intervyularini ko'rib chiqing." },
  { icon: BrainCircuit, title: '3. AI Matching', desc: "Sun'iy intellekt sizga eng mos 3 ta nomzodni tavsiya qiladi." },
  { icon: ShieldCheck, title: "4. Xavfsiz to'lov", desc: "Xavfsiz to'lovni amalga oshiring va xizmat so'ngida baho bering." },
];

const NANNY_STEPS = [
  { icon: UserCheck, title: "1. Ro'yxatdan o'tish", desc: "Shaxsiy ma'lumotlarni kiriting va ID-verifikatsiyadan o'ting." },
  { icon: GraduationCap, title: '2. Akademiya', desc: 'Video-intervyu yuklang va Akademiyada sertifikat oling.' },
  { icon: Search, title: '3. Matching', desc: "O'zingizga mos ish vaqti va lokatsiyaga qarab buyurtma oling." },
  { icon: Wallet, title: '4. Daromad va reyting', desc: "Xavfsiz daromad oling va ota-onalar e'tirofiga ega bo'ling." },
];

export function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState<'parents' | 'nannies'>('parents');
  const steps = activeTab === 'parents' ? PARENT_STEPS : NANNY_STEPS;
  const accent = activeTab === 'parents' ? 'purple' : 'sky';

  return (
    <section id="qanday-ishlaydi" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight"
          >
            Qanday ishlaydi?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Foydalanuvchi yo'li juda oddiy va tushunarli.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-2xl shadow-purple-sm border border-slate-200 inline-flex relative">
            <button
              onClick={() => setActiveTab('parents')}
              className={`relative z-10 px-6 py-3 rounded-xl text-sm font-semibold transition-colors ${activeTab === 'parents' ? 'text-white' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Ota-onalar uchun
            </button>
            <button
              onClick={() => setActiveTab('nannies')}
              className={`relative z-10 px-6 py-3 rounded-xl text-sm font-semibold transition-colors ${activeTab === 'nannies' ? 'text-white' : 'text-slate-600 hover:text-slate-900'}`}
            >
              G'amxo'rlar uchun
            </button>
            <motion.div
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl ${activeTab === 'parents' ? 'bg-purple-600' : 'bg-sky-600'}`}
              animate={{ left: activeTab === 'parents' ? '4px' : 'calc(50%)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>
        </div>

        {/* Connected stepper */}
        <div className="relative min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-4 gap-8 relative"
            >
              <div className={`hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 ${accent === 'purple' ? 'bg-purple-200' : 'bg-sky-200'} -z-10`}></div>
              {steps.map((step, idx) => (
                <div key={idx} className="relative text-center">
                  <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 relative z-10 border-4 border-slate-50 ${accent === 'purple' ? 'bg-purple-100' : 'bg-sky-100'}`}>
                    <step.icon className={`w-7 h-7 ${accent === 'purple' ? 'text-purple-600' : 'text-sky-600'}`} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-500 text-sm">{step.desc}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
