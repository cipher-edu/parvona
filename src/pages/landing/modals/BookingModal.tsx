import { Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Star, AlertCircle, Calendar } from 'lucide-react';
import { DisplayNanny, BookingFormState } from '../types';

interface BookingModalProps {
  nanny: DisplayNanny | null;
  form: BookingFormState;
  setForm: Dispatch<SetStateAction<BookingFormState>>;
  loading: boolean;
  success: boolean;
  error: string;
  onClose: () => void;
  onSubmit: () => void;
}

export function BookingModal({ nanny, form, setForm, loading, success, error, onClose, onSubmit }: BookingModalProps) {
  return (
    <AnimatePresence>
      {nanny && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            {success ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Buyurtma yuborildi!</h3>
                <p className="text-slate-600">Enaga tasdiqlashini kuting.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <img src={nanny.imageUrl} alt={nanny.name} className="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{nanny.name}</h2>
                    <p className="text-purple-600 font-medium">{nanny.hourlyRate}/soat</p>
                  </div>
                </div>

                {/* Sinov darsi toggle */}
                <button
                  onClick={() => setForm(f => ({ ...f, is_trial: !f.is_trial }))}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all mb-4 ${
                    form.is_trial
                      ? 'border-amber-400 bg-amber-50'
                      : 'border-slate-200 bg-white hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${form.is_trial ? 'bg-amber-100' : 'bg-slate-100'}`}>
                      <Star className={`w-5 h-5 ${form.is_trial ? 'text-amber-500 fill-amber-500' : 'text-slate-400'}`} />
                    </div>
                    <div className="text-left">
                      <p className={`text-sm font-bold ${form.is_trial ? 'text-amber-800' : 'text-slate-700'}`}>Sinov darsi</p>
                      <p className="text-xs text-slate-500">1 soat • 50% chegirma</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${form.is_trial ? 'border-amber-400 bg-amber-400' : 'border-slate-300'}`}>
                    {form.is_trial && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </div>
                </button>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Boshlanish sanasi</label>
                      <input
                        type="date"
                        value={form.start_date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={e => setForm(f => ({ ...f, start_date: e.target.value }))}
                        className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Tugash sanasi</label>
                      <input
                        type="date"
                        value={form.end_date}
                        min={form.start_date || new Date().toISOString().split('T')[0]}
                        onChange={e => setForm(f => ({ ...f, end_date: e.target.value }))}
                        className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Kunlik soat soni</label>
                    <select
                      value={form.hours_per_day}
                      onChange={e => setForm(f => ({ ...f, hours_per_day: Number(e.target.value) }))}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                    >
                      {[2, 3, 4, 5, 6, 7, 8].map(h => <option key={h} value={h}>{h} soat</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Manzil</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                      placeholder="Uy manzilingizni kiriting"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Izoh (ixtiyoriy)</label>
                    <textarea
                      value={form.notes}
                      onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                      placeholder="Maxsus talablar, bolaning yoshi..."
                      rows={3}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    {error}
                  </div>
                )}

                <button
                  onClick={onSubmit}
                  disabled={loading || !form.start_date || !form.end_date || !form.address}
                  className="mt-6 w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? 'Yuklanmoqda...' : (
                    <><Calendar className="w-5 h-5" /> Buyurtma yuborish</>
                  )}
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
