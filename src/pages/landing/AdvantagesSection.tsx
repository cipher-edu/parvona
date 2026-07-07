import { motion } from 'motion/react';
import {
  ShieldCheck,
  Video,
  UserCheck,
  Map,
  MapPin,
  AlertCircle,
  Clock,
  GraduationCap,
  Award,
  BrainCircuit,
  Sparkles,
  Search,
  Wallet,
  CreditCard,
} from 'lucide-react';

const ADVANTAGES = [
  {
    icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-100',
    title: 'Ishonch va xavfsizlik',
    points: [
      { icon: Video, text: <><b>Video-tanishuv:</b> 30 soniyali qisqa video-intervyular.</> },
      { icon: UserCheck, text: <><b>ID-verifikatsiya:</b> Pasport va sudlanmaganlik tekshiruvi.</> },
      { icon: ShieldCheck, text: <><b>Sug'urta tizimi:</b> Har bir buyurtma uchun kichik sug'urta paketi.</> },
    ],
  },
  {
    icon: Map, color: 'text-emerald-600', bg: 'bg-emerald-100',
    title: 'Innovatsion qulayliklar',
    points: [
      { icon: MapPin, text: <><b>Real vaqtda kuzatuv (GPS):</b> Sayr vaqtida xaritada kuzatish.</> },
      { icon: AlertCircle, text: <><b>Favqulodda tugma (SOS):</b> Tezkor yordam chaqirish tugmasi.</> },
      { icon: Clock, text: <><b>Sinov muddati:</b> Arzonlashtirilgan 2-3 soatlik tanishuv darsi.</> },
    ],
  },
  {
    icon: GraduationCap, color: 'text-amber-600', bg: 'bg-amber-100',
    title: "Ta'lim va jamiyat",
    points: [
      { icon: GraduationCap, text: <><b>Parvona Akademiya:</b> Oflayn va onlayn amaliy mashg'ulotlar.</> },
      { icon: Award, text: <><b>Maxsus nishonlar:</b> "Eng sabrli", "Kreativ" kabi reytinglar.</> },
    ],
  },
  {
    icon: BrainCircuit, color: 'text-purple-600', bg: 'bg-purple-100',
    title: "Sun'iy intellekt",
    points: [
      { icon: Sparkles, text: <><b>AI-Matching:</b> Talablarga mos 3 ta nomzodni avtomatik tavsiya qilish.</> },
      { icon: Search, text: <><b>Ko'p tilli qo'llab-quvvatlash:</b> O'zbek, rus, ingliz tillari.</> },
    ],
  },
  {
    icon: Wallet, color: 'text-rose-600', bg: 'bg-rose-100',
    title: 'Mahalliylashtirish',
    points: [
      { icon: CreditCard, text: <><b>To'lov tizimlari:</b> Payme, Click, Uzum Pay bilan chuqur integratsiya.</> },
      { icon: MapPin, text: <><b>Mahalla bilan ishlash:</b> "O'z mahallangdan top" funksiyasi.</> },
    ],
  },
];

export function AdvantagesSection() {
  return (
    <section id="afzalliklar" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight"
          >
            Platformamizning o'ziga xos afzalliklari
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Xavfsizlik, innovatsiya va qulaylik — bizning asosiy qadriyatlarimiz.
          </motion.p>
        </div>

        {/* Divider-based checklist — no card chrome, hierarchy comes from spacing */}
        <div className="grid md:grid-cols-2 md:gap-x-16">
          {ADVANTAGES.map((adv, idx) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 2) * 0.08 }}
              className={`py-8 flex gap-5 ${idx !== 0 ? 'border-t border-slate-100' : ''} ${idx === 1 ? 'md:border-t-0' : ''}`}
            >
              <div className={`w-12 h-12 shrink-0 ${adv.bg} rounded-xl flex items-center justify-center`}>
                <adv.icon className={`w-6 h-6 ${adv.color}`} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{adv.title}</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {adv.points.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <p.icon className={`w-4 h-4 ${adv.color} mt-0.5 shrink-0`} />
                      {p.text}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
