import { motion } from 'motion/react';

export function CTASection() {
  return (
    <section className="py-24 bg-purple-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight"
        >
          O'z oilangizni ishonchli qo'llarga topshiring
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-purple-100 mb-10"
        >
          Hozir harakat qiling va Parvona ilovasini yuklab oling.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <button className="bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all flex items-center justify-center gap-3 hover:scale-105 active:scale-95">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.79 3.59-.76 1.56.04 2.87.73 3.65 1.89-3.23 1.96-2.75 6.06.45 7.34-.78 1.98-1.7 3.74-2.77 4.7zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            App Store
          </button>
          <button className="bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all flex items-center justify-center gap-3 hover:scale-105 active:scale-95">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.609 1.814L13.792 12 3.61 22.186a1.98 1.98 0 0 1-.527-1.333V3.147c0-.526.198-1.004.526-1.333zM14.925 10.868l2.507-1.447L5.34 2.445l9.585 8.423zM18.42 12.883l-3.495-2.015-1.133 1.132 1.133 1.132 3.495-2.015a1.03 1.03 0 0 0 0-1.784l-2.507-1.447zM14.925 13.132l-9.585 8.423 12.092-6.976-2.507-1.447z"/>
            </svg>
            Google Play
          </button>
        </motion.div>
      </div>
    </section>
  );
}
