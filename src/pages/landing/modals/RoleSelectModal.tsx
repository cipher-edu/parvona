import { motion, AnimatePresence } from 'motion/react';
import { Users, HeartHandshake } from 'lucide-react';

interface RoleSelectModalProps {
  isOpen: boolean;
  onSelect: (role: 'parent' | 'nanny') => void;
}

export function RoleSelectModal({ isOpen, onSelect }: RoleSelectModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className="bg-white rounded-[2rem] p-7 sm:p-8 max-w-lg w-full shadow-brand-lg border border-slate-200/80"
          >
            <div className="text-center mb-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-2">Profilingizni tanlang</h2>
              <p className="text-slate-600 text-sm sm:text-base">Platformadan qanday maqsadda foydalanmoqchisiz?</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => onSelect('parent')}
                className="bg-white border border-slate-200 hover:border-brand-500 hover:bg-brand-50/60 p-6 rounded-2xl text-left transition-all duration-200 group active:scale-[0.98]"
              >
                <div className="w-11 h-11 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Users className="w-5 h-5" strokeWidth={1.8} aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Ota-ona / Buyurtmachi</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Farzandim yoki yaqinlarim uchun yordamchi izlayman</p>
              </button>

              <button
                onClick={() => onSelect('nanny')}
                className="bg-white border border-slate-200 hover:border-brand-500 hover:bg-brand-50/60 p-6 rounded-2xl text-left transition-all duration-200 group active:scale-[0.98]"
              >
                <div className="w-11 h-11 bg-amber-100/80 text-amber-800 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <HeartHandshake className="w-5 h-5" strokeWidth={1.8} aria-hidden />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Mutaxassis</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Ish izlayapman va xizmatlarimni taklif qilaman</p>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
