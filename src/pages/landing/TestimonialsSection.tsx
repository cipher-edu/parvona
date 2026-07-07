import { motion } from 'motion/react';
import { Star, MessageSquareQuote } from 'lucide-react';
import { Review } from '../../api/types';

interface TestimonialsSectionProps {
  reviews: Review[];
  loading: boolean;
}

const GRADIENTS = [
  'from-purple-500 to-indigo-600',
  'from-sky-500 to-blue-600',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-pink-600',
  'from-amber-500 to-orange-600',
  'from-violet-500 to-purple-600',
];

export function TestimonialsSection({ reviews, loading }: TestimonialsSectionProps) {
  return (
    <section id="sharhlar" className="py-24 bg-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight"
          >
            Foydalanuvchilarimiz sharhlari
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            Parvona orqali xizmatdan foydalangan insonlarning haqiqiy izohlari.
          </motion.p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-purple-sm border border-slate-100 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200" />
                  <div className="space-y-1.5">
                    <div className="h-3.5 w-28 bg-slate-200 rounded-full" />
                    <div className="h-3 w-20 bg-slate-200 rounded-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-slate-200 rounded-full" />
                  <div className="h-3 bg-slate-200 rounded-full w-4/5" />
                  <div className="h-3 bg-slate-200 rounded-full w-3/5" />
                </div>
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, idx) => {
              const initials = review.author.name
                .split(' ')
                .map(w => w[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              const grad = GRADIENTS[idx % GRADIENTS.length];
              return (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                  className="bg-white rounded-3xl p-6 shadow-purple-sm border border-slate-100 relative flex flex-col"
                >
                  <MessageSquareQuote className="absolute top-5 right-5 w-8 h-8 text-purple-100" />

                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                      />
                    ))}
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-5 line-clamp-4">
                    "{review.text}"
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    {review.author.photo ? (
                      <img
                        src={review.author.photo}
                        alt={review.author.name}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                        {initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {review.author.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {review.author.role === 'parent' ? 'Ota-ona' : 'Enaga'} · {review.target.name} haqida
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-purple-sm border border-slate-100 relative"
            >
              <div className="absolute top-8 right-8 text-purple-200">
                <MessageSquareQuote className="w-12 h-12" />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl">D</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Dilbar, 32 yosh</h3>
                  <p className="text-purple-600 text-sm font-medium">Professional Enaga</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-600 italic">
                "Parvona orqali ishonchli oilalarda ishlayapman. Daromadim 2 barobar oshdi va mehnatim qadrlanayotganini his qilyapman."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-purple-sm border border-slate-100 relative"
            >
              <div className="absolute top-8 right-8 text-sky-200">
                <MessageSquareQuote className="w-12 h-12" />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl">A</div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Aysel, 28 yosh</h3>
                  <p className="text-sky-600 text-sm font-medium">Yosh Ona</p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-600 italic">
                "Parvona orqali o'zimizga eng mos enagani topdik. Xavfsiz to'lov tizimi menga xotirjamlik beradi."
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
