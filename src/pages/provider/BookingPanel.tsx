import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, Ticket, TriangleAlert } from 'lucide-react';
import { createBooking } from '../../api/bookings';
import { useAuthStore } from '../../store/useAuthStore';
import { toast } from '../../components/ui/Toast';
import { Input, Textarea } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuthGate } from '../landing/auth/AuthGate';
import type { DisplayNanny } from '../landing/types';

const todayIso = () => new Date().toISOString().slice(0, 10);

function daysBetween(a: string, b: string) {
  return Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86_400_000) + 1;
}

function eachDay(a: string, b: string): string[] {
  const out: string[] = [];
  const d = new Date(a);
  const end = new Date(b);
  while (d <= end && out.length < 400) {
    out.push(d.toISOString().slice(0, 10));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

interface Props {
  provider: DisplayNanny;
  busyDays: Set<string>;
}

type Errors = Partial<Record<'start' | 'end' | 'address', string>>;

export function BookingPanel({ provider, busyDays }: Props) {
  const { open: openAuth } = useAuthGate();
  const djangoUser = useAuthStore(s => s.djangoUser);
  const role = useAuthStore(s => s.role);

  const [trial, setTrial]     = useState(false);
  const [start, setStart]     = useState('');
  const [end, setEnd]         = useState('');
  const [hours, setHours]     = useState(4);
  const [address, setAddress] = useState('');
  const [notes, setNotes]     = useState('');
  const [errors, setErrors]   = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  const effEnd = trial ? start : end;

  const estimate = useMemo(() => {
    if (!start || !effEnd || effEnd < start) return null;
    const rate = provider.hourlyRateNum;
    if (trial) return { total: Math.round(rate * 0.5), lines: [`1 soat × ${Math.round(rate * 0.5).toLocaleString('uz-UZ')} so'm (sinov, -50%)`] };
    const days = daysBetween(start, effEnd);
    const base = Math.round(days * hours * rate);
    const lines = [`${days} kun × ${hours} soat × ${rate.toLocaleString('uz-UZ')} so'm`];
    let subtotal = base;
    if (start <= todayIso()) {
      const extra = Math.round(base * 0.15);
      subtotal += extra;
      lines.push(`Shoshilinch buyurtma +${extra.toLocaleString('uz-UZ')} so'm`);
    }
    if (days >= 7) {
      const disc = Math.round(subtotal * 0.1);
      subtotal -= disc;
      lines.push(`Uzoq muddat -${disc.toLocaleString('uz-UZ')} so'm`);
    }
    return { total: subtotal, lines };
  }, [start, effEnd, hours, trial, provider.hourlyRateNum]);

  const conflicts = useMemo(() => {
    if (!start || !effEnd || effEnd < start) return [] as string[];
    return eachDay(start, effEnd).filter(d => busyDays.has(d));
  }, [start, effEnd, busyDays]);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!start) e.start = 'Boshlanish sanasini tanlang';
    else if (start < todayIso()) e.start = "O'tgan sanani tanlab bo'lmaydi";
    if (!trial) {
      if (!end) e.end = 'Tugash sanasini tanlang';
      else if (start && end < start) e.end = 'Tugash sanasi boshlanishdan oldin bo\'lishi mumkin emas';
    }
    if (address.trim().length < 5) e.address = "Manzilni to'liqroq yozing (ko'cha, uy)";
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!djangoUser) { openAuth(); return; }
    if (role !== 'parent') {
      toast.info("Buyurtma berish uchun ota-ona hisobi kerak. Mutaxassis hisobi bilan buyurtma berib bo'lmaydi.");
      return;
    }
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      await createBooking({
        nanny_id:      provider.nannyUserId,
        start_date:    start,
        end_date:      effEnd,
        hours_per_day: trial ? 1 : hours,
        address:       address.trim(),
        notes:         notes.trim(),
        is_trial:      trial,
      });
      setDone(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Buyurtmani yuborib bo'lmadi. Qayta urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div id="buyurtma" className="rounded-3xl border border-slate-200 bg-white p-7 text-center scroll-mt-24">
        <span className="mx-auto w-14 h-14 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" aria-hidden />
        </span>
        <h3 className="mt-5 text-xl font-bold text-slate-900">Buyurtma yuborildi</h3>
        <p className="mt-2 text-slate-600 leading-relaxed">
          {provider.name} buyurtmani ko'rib chiqadi. Javob kelganda sizga xabar beramiz.
        </p>
        <Link
          to="/dashboard/bookings"
          className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-brand-700 px-6 font-semibold text-white hover:bg-brand-800"
        >
          Buyurtmalarimga o'tish
        </Link>
      </div>
    );
  }

  return (
    <div className="p-2 rounded-[2.25rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10 scroll-mt-24" id="buyurtma">
      <form
        onSubmit={submit}
        noValidate
        className="rounded-[calc(2.25rem-0.5rem)] border border-slate-200/90 bg-white p-6 sm:p-7 shadow-brand-md"
      >
      <div className="flex items-baseline justify-between">
        <p className="text-slate-900">
          <span className="text-3xl font-extrabold tabular">{provider.hourlyRateNum.toLocaleString('uz-UZ')}</span>
          <span className="text-slate-600"> so'm/soat</span>
        </p>
      </div>

      <button
        type="button"
        onClick={() => setTrial(t => !t)}
        aria-pressed={trial}
        className={`mt-5 w-full text-left rounded-2xl border p-4 flex items-start gap-3 transition-colors ${trial ? 'border-brand-600 bg-brand-50' : 'border-slate-300 hover:border-slate-400'}`}
      >
        <Ticket className={`w-5 h-5 mt-0.5 shrink-0 ${trial ? 'text-brand-700' : 'text-slate-500'}`} aria-hidden />
        <span>
          <span className="block font-semibold text-slate-900">Sinov buyurtmasi</span>
          <span className="block text-sm text-slate-600 mt-0.5">1 soat, narxi 50% arzon. Tanishib ko'rish uchun.</span>
        </span>
      </button>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className={trial ? 'col-span-2' : ''}>
          <Input
            type="date" label={trial ? 'Sana' : 'Boshlanish'} required
            value={start} min={todayIso()}
            onChange={e => { setStart(e.target.value); if (end && e.target.value > end) setEnd(''); }}
            error={errors.start}
          />
        </div>
        {!trial && (
          <Input
            type="date" label="Tugash" required
            value={end} min={start || todayIso()}
            onChange={e => setEnd(e.target.value)}
            error={errors.end}
          />
        )}
      </div>

      {conflicts.length > 0 && (
        <p className="mt-3 flex gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-3 text-sm text-amber-900" role="status">
          <TriangleAlert className="w-4 h-4 mt-0.5 shrink-0" aria-hidden />
          Tanlangan sanalarning {conflicts.length} tasi mutaxassisning jadvalida band. Buyurtma baribir yuborilishi mumkin, lekin tasdiqlanmasligi ehtimol.
        </p>
      )}

      {!trial && (
        <div className="mt-4">
          <span className="text-sm font-semibold text-slate-800" id="hours-label">Kuniga necha soat</span>
          <div className="mt-1.5 inline-flex items-center rounded-xl border border-slate-300 bg-white" role="group" aria-labelledby="hours-label">
            <button type="button" onClick={() => setHours(h => Math.max(1, h - 1))} disabled={hours <= 1}
              className="w-12 h-12 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-l-xl disabled:opacity-30" aria-label="Kamaytirish">
              <Minus className="w-4 h-4" />
            </button>
            <output className="w-14 text-center text-lg font-bold tabular" aria-live="polite">{hours}</output>
            <button type="button" onClick={() => setHours(h => Math.min(12, h + 1))} disabled={hours >= 12}
              className="w-12 h-12 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-r-xl disabled:opacity-30" aria-label="Ko'paytirish">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-4">
        <Input
          label="Manzil" required placeholder="Navoiy sh., Navoiy ko'chasi, 12-uy"
          value={address} onChange={e => setAddress(e.target.value)} error={errors.address}
          autoComplete="street-address" maxLength={300}
        />
        <Textarea
          label="Izoh" rows={3} placeholder="Masalan: bola 4 yoshda, allergiyasi bor"
          hint="Ixtiyoriy"
          value={notes} onChange={e => setNotes(e.target.value)} maxLength={500}
        />
      </div>

      {estimate && (
        <div className="mt-5 rounded-2xl bg-slate-50 border border-slate-200 p-4">
          <ul className="space-y-1 text-sm text-slate-600">
            {estimate.lines.map(l => <li key={l}>{l}</li>)}
          </ul>
          <div className="mt-3 pt-3 border-t border-slate-200 flex items-baseline justify-between">
            <span className="font-semibold text-slate-800">Taxminiy jami</span>
            <span className="text-2xl font-extrabold tabular text-slate-900">{estimate.total.toLocaleString('uz-UZ')} so'm</span>
          </div>
          <p className="mt-2 text-xs text-slate-500 leading-relaxed">
            Tungi soatlar (+20%) va bayram kunlari (+30%) buyurtma yuborilganda hisoblanadi. To'lov xizmatdan keyin mutaxassis bilan kelishiladi.
          </p>
        </div>
      )}

      <Button type="submit" size="lg" fullWidth loading={loading} className="mt-5">
        {djangoUser ? 'Buyurtma yuborish' : "Kirish va buyurtma berish"}
      </Button>
      <p className="mt-3 text-center text-xs text-slate-500">Yuborishdan oldin hech narsa to'lanmaydi</p>
      </form>
    </div>
  );
}
