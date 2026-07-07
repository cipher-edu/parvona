import { motion, AnimatePresence } from 'motion/react';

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
          className="fixed inset-0 z-[90] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Profilingizni tanlang</h2>
              <p className="text-slate-600">Platformadan qanday maqsadda foydalanmoqchisiz?</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => onSelect('parent')}
                className="bg-white border-2 border-slate-200 hover:border-sky-400 hover:bg-sky-50 p-6 rounded-2xl text-left transition-all group"
              >
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  👨‍👩‍👧‍👦
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Ota-ona</h3>
                <p className="text-sm text-slate-500">Farzandim yoki yaqinlarim uchun enaga izlayman</p>
              </button>

              <button
                onClick={() => onSelect('nanny')}
                className="bg-white border-2 border-slate-200 hover:border-purple-400 hover:bg-purple-50 p-6 rounded-2xl text-left transition-all group"
              >
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  👩‍⚕️
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Enaga</h3>
                <p className="text-sm text-slate-500">Ish izlayapman va xizmatlarimni taklif qilaman</p>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
