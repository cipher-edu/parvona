import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

type ToastKind = 'success' | 'error' | 'info';

interface ToastItem {
  id:      number;
  kind:    ToastKind;
  message: string;
}

type Listener = (items: ToastItem[]) => void;

let items: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach(l => l(items));
}

function push(kind: ToastKind, message: string, ms = 4500) {
  const id = nextId++;
  items = [...items, { id, kind, message }].slice(-4);
  emit();
  window.setTimeout(() => dismiss(id), ms);
}

function dismiss(id: number) {
  items = items.filter(t => t.id !== id);
  emit();
}

/** Hook'siz global API: `toast.error('...')` — alert() o'rniga */
export const toast = {
  success: (m: string) => push('success', m),
  error:   (m: string) => push('error', m, 6000),
  info:    (m: string) => push('info', m),
};

const ICONS = {
  success: <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" aria-hidden />,
  error:   <AlertCircle  className="w-5 h-5 text-red-600 shrink-0"   aria-hidden />,
  info:    <Info         className="w-5 h-5 text-slate-500 shrink-0" aria-hidden />,
};

/** App ildizida bir marta joylashtiriladi */
export function Toaster() {
  const [list, setList] = useState<ToastItem[]>(items);

  useEffect(() => {
    listeners.add(setList);
    return () => { listeners.delete(setList); };
  }, []);

  return (
    <div
      className="fixed z-[90] bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-96 flex flex-col gap-2 pointer-events-none"
      role="region"
      aria-label="Bildirishnomalar"
      aria-live="polite"
    >
      <AnimatePresence initial={false}>
        {list.map(t => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ type: 'spring', duration: 0.35, bounce: 0.15 }}
            className="pointer-events-auto flex items-start gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-brand-md"
            role={t.kind === 'error' ? 'alert' : 'status'}
          >
            {ICONS[t.kind]}
            <p className="text-sm text-slate-800 leading-snug flex-1">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="text-slate-400 hover:text-slate-700 transition-colors -mr-1"
              aria-label="Yopish"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
