import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function FeaturesSection() {
  return (
    <section id="imkoniyatlar" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight"
          >
            Parvona — nafaqat enaga, balki butun oila uchun ishonchli parvarish platformasi
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            O'zbekistonda birinchi bo'lib ayollarni professional g'amxo'r qilib tayyorlaymiz va sizga quyidagi xizmatlarni taklif qilamiz:
          </motion.p>
        </div>

        {/* Asymmetric bento: one wide feature tile + three supporting tiles */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="md:col-span-6 bg-white rounded-3xl p-8 md:p-10 shadow-purple-sm border border-slate-100 hover:shadow-purple-md transition-all grid md:grid-cols-2 gap-8 items-center"
          >
            <div>
              <div className="w-16 h-16 bg-rose-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                👩‍❤️‍👩
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Enaga topish va yollash xizmati</h3>
              <p className="text-slate-500">Boshidan oxirigacha — izlashdan xavfsiz to'lovgacha bir joyda.</p>
            </div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-600">
                <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Tez izlash (Navoiy bo'yicha filtrlar: yosh, tajriba, til, narx)</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>To'liq profil + video intervyu + mijozlar reytingi</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Bir marta bosish bilan bron qilish va xavfsiz to'lov</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>Shartnoma va sug'urta bilan rasmiy yollash</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 bg-white rounded-3xl p-7 shadow-purple-sm border border-slate-100 hover:shadow-purple-md transition-all"
          >
            <div className="w-14 h-14 bg-sky-100 rounded-2xl flex items-center justify-center text-2xl mb-5">
              🧸
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Bolalar va sog'lom insonlar uchun</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <span>Professional enagalar va bolalar g'amxo'rlari</span>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <span>Moslashuvchan jadval: soatlik, kunlik, hafta oxiri</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 bg-white rounded-3xl p-7 shadow-purple-sm border border-slate-100 hover:shadow-purple-md transition-all"
          >
            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-2xl mb-5">
              👵
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Qariyalar uchun maxsus parvarish</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                <span>Tajribali qariyalar enagalari (medical background bilan)</span>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                <span>Dori-darmon eslatmalari, yurish-turish yordami</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 bg-white rounded-3xl p-7 shadow-purple-sm border border-slate-100 hover:shadow-purple-md transition-all"
          >
            <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-2xl mb-5">
              ♿
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Inkluziv parvarish</h3>
            <p className="text-xs font-medium text-emerald-600 mb-4">Maxsus ehtiyojlilar uchun</p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Autizm, Down sindromi va boshqa holatlar uchun o'qitilgan ayollar</span>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Individual yondashuv va maxsus sertifikatlar</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
