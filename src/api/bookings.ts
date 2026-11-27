import { api } from './client';
import { Booking, BookingCreatePayload, BookingStatus, PaginatedResponse } from './types';

/** Buyurtmalar o'zgarganda (yaratish/holat) UI'ning boshqa qismlari (sidebar belgisi) yangilanishi uchun */
export const BOOKINGS_CHANGED_EVENT = 'parvona:bookings-changed';
const notifyBookingsChanged = () => window.dispatchEvent(new Event(BOOKINGS_CHANGED_EVENT));

export async function getMyBookings(
  status?: BookingStatus,
): Promise<PaginatedResponse<Booking>> {
  return api.get<PaginatedResponse<Booking>>('/api/bookings/', status ? { status } : undefined);
}

export async function getBookingById(id: string): Promise<Booking> {
  return api.get<Booking>(`/api/bookings/${id}/`);
}

export async function createBooking(payload: BookingCreatePayload): Promise<Booking> {
  const created = await api.post<Booking>('/api/bookings/', payload);
  notifyBookingsChanged();
  return created;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  cancelReason?: string,
): Promise<Booking> {
  try {
    const updated = await api.patch<Booking>(`/api/bookings/${id}/status/`, {
      status,
      cancel_reason: cancelReason || '',
    });
    notifyBookingsChanged();
    return updated;
  } catch (err) {
    // Server holatni allaqachon o'zgartirgan bo'lishi mumkin, javob esa keyingi bosqichda
    // (masalan, bildirishnoma yuborishda) xato bilan qaytgan. Bunda UI "qotib" qolmasligi uchun
    // haqiqiy holatni tekshiramiz: kutilgan holatga o'tgan bo'lsa — muvaffaqiyat deb hisoblaymiz.
    try {
      const fresh = await getBookingById(id);
      if (fresh.status === status) { notifyBookingsChanged(); return fresh; }
    } catch { /* tekshirib bo'lmadi — asl xatoni qaytaramiz */ }
    throw err;
  }
}

export const STATUS_LABELS: Record<BookingStatus, string> = {
  pending:   'Kutilmoqda',
  confirmed: 'Tasdiqlangan',
  active:    'Faol',
  completed: 'Yakunlangan',
  cancelled: 'Bekor qilingan',
  disputed:  'Shikoyat',
  resolved:  'Hal etildi',
};

export const STATUS_COLORS: Record<BookingStatus, string> = {
  pending:   'bg-amber-100 text-amber-800',
  confirmed: 'bg-indigo-100 text-indigo-800',
  active:    'bg-emerald-100 text-emerald-800',
  completed: 'bg-slate-100 text-slate-700',
  cancelled: 'bg-red-100 text-red-700',
  disputed:  'bg-amber-100/90 text-amber-900',
  resolved:  'bg-brand-100 text-brand-800',
};
