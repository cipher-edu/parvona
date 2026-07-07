import { motion } from 'motion/react';
import { HeartHandshake, Wallet, GraduationCap, Star } from 'lucide-react';

const TIMELINE = [
  {
    year: '2026 yil (hozirgi bosqich)',
    color: 'text-purple-700',
    dot: 'bg-purple-600',
    items: [
      "Navoiyda to'liq ishga tushirish",
      '500+ ayol professional sertifikat oladi',
      'Bolalar, qariyalar va inkluziv parvarish bo\'yicha 1000+ muvaffaqiyatli buyurtma',
    ],
  },
  {
    year: '2027 yil',
    color: 'text-purple-600',
    dot: 'bg-purple-500',
    items: [
      "Samarqand, Buxoro, Andijon va Farg'onaga chiqish",
      '3000+ ayol o\'qitiladi',
      'Yangi yo\'nalishlar: uy tibbiy yordamchi va psixologik qo\'llab-quvvatlash',
    ],
  },
  {
    year: '2028 yil',
    color: 'text-purple-500',
    dot: 'bg-purple-400',
    items: [
      "Butun O'zbekiston bo'ylab qamrov",
      'Xalqaro standartlarga (ISO) mos sertifikatlar',
      "Mobil ilovani rus, o'zbek va ingliz tillarida to'liq ishga tushirish",
    ],
  },
  {
    year: 'Uzoq muddatli vizyon',
    color: 'text-sky-600',
    dot: 'bg-sky-500',
    items: [
      "Markaziy Osiyoda yetakchi ayollar iqtisodiy kuchini oshiruvchi platforma bo'lish",
      "50 000 ayolga munosib ish o'rni yaratish",
      'Har bir oilaga "Parvona" darajasidagi xavfsiz va professional parvarish yetkazish',
    ],
  },
];

const REVENUE = [
  { icon: Wallet, title: '15% Komissiya', desc: "Har bir muvaffaqiyatli buyurtma va tranzaksiyadan olinadigan xizmat haqi.", color: 'text-emerald-600' },
  { icon: GraduationCap, title: "O'qitish kurslari", desc: "Parvona Akademiyasidagi professional enagalar tayyorlash kurslari ($50-200).", color: 'text-purple-600' },
  { icon: Star, title: 'Premium obuna', desc: "Oilalar uchun qo'shimcha imtiyozlar va VIP xizmatlar ($10-30/oy).", color: 'text-amber-500' },
];

export function RoadmapSection() {
  return (
    <section id="kelajak" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight"
          >
            Bugun Navoiy — ertaga butun O'zbekiston va undan ham uzoqroq
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Loyihamizning kelajakdagi rivojlanish yo'nalishlari.
          </motion.p>
        </div>

        <div className="relative border-l-2 border-purple-200 ml-4 md:ml-0 md:border-l-0">
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -ml-[1px] w-[2px] bg-purple-200"></div>

          <div className="space-y-12">
            {TIMELINE.map((stage, idx) => (
              <motion.div
                key={stage.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                className="relative flex flex-col md:flex-row items-center md:justify-between group"
              >
                <div className={`absolute left-[-25px] md:left-1/2 md:-ml-3 w-6 h-6 rounded-full ${stage.dot} border-4 border-slate-50 z-10 group-hover:scale-125 transition-transform`}></div>
                {idx % 2 === 0 ? (
                  <>
                    <div className="w-full md:w-[45%] pl-8 md:pl-0 md:pr-12 md:text-right">
                      <h3 className={`text-2xl font-bold ${stage.color} mb-2`}>{stage.year}</h3>
                      <ul className="space-y-2 text-slate-600">
                        {stage.items.map((item, i) => <li key={i}>• {item}</li>)}
                      </ul>
                    </div>
                    <div className="hidden md:block w-[45%]"></div>
                  </>
                ) : (
                  <>
                    <div className="hidden md:block w-[45%]"></div>
                    <div className="w-full md:w-[45%] pl-8 md:pl-12">
                      <h3 className={`text-2xl font-bold ${stage.color} mb-2`}>{stage.year}</h3>
                      <ul className="space-y-2 text-slate-600">
                        {stage.items.map((item, i) => <li key={i}>• {item}</li>)}
                      </ul>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-20 bg-white border border-slate-100 shadow-purple-sm rounded-3xl p-8 text-center max-w-4xl mx-auto"
        >
          <div className="grid sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            <div className="pt-4 sm:pt-0">
              <p className="text-3xl font-bold text-slate-900 mb-2">40%</p>
              <p className="text-sm text-slate-500">oilalar ishonchli g'amxo'r topa olmaydi</p>
            </div>
            <div className="pt-4 sm:pt-0">
              <p className="text-3xl font-bold text-slate-900 mb-2">1 mln+</p>
              <p className="text-sm text-slate-500">ishsiz ayollar bor</p>
            </div>
            <div className="pt-4 sm:pt-0">
              <p className="text-xl font-bold text-purple-600 mb-2 flex items-center justify-center gap-2">
                <HeartHandshake className="w-6 h-6" /> Parvona
              </p>
              <p className="text-sm text-slate-500">ikkalasini ham birlashtiradi</p>
            </div>
          </div>
        </motion.div>

        {/* Revenue model — folded in as a compact strip, not a repeated 3-card grid */}
        <motion.div
          id="biznes-model"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 max-w-4xl mx-auto"
        >
          <p className="text-center text-sm font-semibold text-slate-500 mb-4">Platforma qanday pul topadi?</p>
          <div className="bg-white border border-slate-100 rounded-3xl shadow-purple-sm grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {REVENUE.map(item => (
              <div key={item.title} className="p-6 flex items-start gap-3">
                <item.icon className={`w-5 h-5 ${item.color} shrink-0 mt-0.5`} />
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
