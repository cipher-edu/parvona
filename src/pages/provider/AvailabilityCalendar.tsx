import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getNannyAvailability, type AvailabilityDay } from '../../api/availability';

const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'];
const WEEKDAYS = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];

const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

interface Props {
  /** Foydalanuvchi (User) UUID — jadval enaga profiliga emas, foydalanuvchiga bog'langan */
  providerUserId: string;
  onBusyChange?: (busy: Set<string>) => void;
}

export function AvailabilityCalendar({ providerUserId, onBusyChange }: Props) {
  const today = new Date();
  const [cursor, setCursor] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const [busy, setBusy] = useState<Record<string, AvailabilityDay['status']>>({});
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setFailed(false);
    getNannyAvailability(providerUserId, cursor.y, cursor.m + 1)
      .then(rows => {
        if (!alive) return;
        setBusy(prev => {
          const next = { ...prev };
          // shu oy uchun eskisini tozalab, yangisini yozamiz
          Object.keys(next).forEach(k => { if (k.startsWith(`${cursor.y}-${String(cursor.m + 1).padStart(2, '0')}`)) delete next[k]; });
          (Array.isArray(rows) ? rows : []).forEach(r => { next[r.date] = r.status; });
          return next;
        });
      })
      .catch(() => alive && setFailed(true));
    return () => { alive = false; };
  }, [providerUserId, cursor.y, cursor.m]);

  useEffect(() => {
    onBusyChange?.(new Set(Object.entries(busy).filter(([, s]) => s !== 'available').map(([d]) => d)));
  }, [busy, onBusyChange]);

  const cells = useMemo(() => {
    const first = new Date(cursor.y, cursor.m, 1);
    const offset = (first.getDay() + 6) % 7; // dushanba = 0
    const days = new Date(cursor.y, cursor.m + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)] as (number | null)[];
  }, [cursor]);

  const todayIso = iso(today.getFullYear(), today.getMonth(), today.getDate());
  const atStart = cursor.y === today.getFullYear() && cursor.m === today.getMonth();

  const step = (delta: number) =>
    setCursor(c => {
      const d = new Date(c.y, c.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-slate-900">{MONTHS[cursor.m]} {cursor.y}</h3>
        <div className="flex gap-1">
          <button
            onClick={() => step(-1)}
            disabled={atStart}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent"
            aria-label="Oldingi oy"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => step(1)}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 hover:bg-slate-100"
            aria-label="Keyingi oy"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center" role="grid" aria-label="Bo'sh va band kunlar">
        {WEEKDAYS.map(w => <div key={w} className="text-xs font-semibold text-slate-500 pb-2" role="columnheader">{w}</div>)}
        {cells.map((d, i) => {
          if (d === null) return <div key={`e${i}`} />;
          const key = iso(cursor.y, cursor.m, d);
          const status = busy[key];
          const past = key < todayIso;
          const unavailable = status === 'busy' || status === 'vacation';
          return (
            <div
              key={key}
              role="gridcell"
              aria-label={`${d}-${MONTHS[cursor.m]}${unavailable ? (status === 'vacation' ? ", ta'tilda" : ', band') : past ? '' : ", bo'sh"}`}
              className={[
                'h-10 flex items-center justify-center rounded-lg text-sm tabular',
                past ? 'text-slate-300'
                  : unavailable ? 'bg-slate-100 text-slate-400 line-through'
                  : 'bg-brand-50 text-brand-900 font-semibold',
                key === todayIso ? 'ring-2 ring-brand-600' : '',
              ].join(' ')}
            >
              {d}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded bg-brand-100" />Bo'sh</span>
        <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded bg-slate-200" />Band yoki ta'tilda</span>
        {failed && <span className="text-red-600">Jadval yuklanmadi</span>}
      </div>
    </div>
  );
}
