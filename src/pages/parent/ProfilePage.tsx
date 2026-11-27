import { toast } from '../../components/ui/Toast';
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Camera, ShieldCheck, Mail, Phone, User as UserIcon, MessageCircle, Link2, Unlink } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { PageSpinner } from '../../components/ui/Spinner';
import { PageHeader } from '../../components/layout/PageHeader';
import { useAuthStore } from '../../store/useAuthStore';
import { api } from '../../api/client';
import { connectMyTelegram, disconnectMyTelegram } from '../../api/users';
import { DjangoUser } from '../../api/types';

interface ProfileForm {
  name:  string;
  phone: string;
}

export default function ProfilePage() {
  const { djangoUser, patchUser } = useAuthStore();
  const [form, setForm]         = useState<ProfileForm>({ name: '', phone: '' });
  const [loading, setLoading]   = useState(true);
  const [saving, setSaving]     = useState(false);
  const [isEditing, setEditing] = useState(false);
  const [success, setSuccess]   = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [photoUploading, setPhotoUploading] = React.useState(false);
  const [tgToken, setTgToken]         = useState('');
  const [tgConnecting, setTgConnecting] = useState(false);
  const [tgDisconnecting, setTgDisconnecting] = useState(false);
  const [tgError, setTgError]         = useState('');
  const [tgSuccess, setTgSuccess]     = useState('');

  // Fon sinxronlash (refreshMe) tahrir qilinayotgan formani o'chirib yubormasligi uchun
  // faqat tahrir rejimida bo'lmaganda store'dan nusxa olamiz.
  useEffect(() => {
    if (!djangoUser) { setLoading(false); return; }
    if (!isEditing) setForm({ name: djangoUser.name || '', phone: djangoUser.phone || '' });
    setLoading(false);
  }, [djangoUser?.name, djangoUser?.phone, isEditing]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Rasm hajmi 5MB dan oshmasin'); return; }
    setPhotoUploading(true);
    try {
      const formData = new FormData();
      formData.append('photo', file);
      const updated = await api.patch<DjangoUser>('/api/auth/me/', formData);
      patchUser(updated);
    } catch {
      toast.error('Rasm yuklanmadi. Qayta urinib ko\'ring.');
    } finally {
      setPhotoUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await api.patch<DjangoUser>('/api/auth/me/', { name: form.name, phone: form.phone });
      patchUser(updated);
      setEditing(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      toast.error('Saqlashda xatolik yuz berdi');
    } finally {
      setSaving(false);
    }
  };

  const handleTgConnect = async () => {
    if (!tgToken.trim()) return;
    setTgConnecting(true);
    setTgError('');
    setTgSuccess('');
    try {
      const updated = await connectMyTelegram(tgToken.trim());
      patchUser(updated);
      setTgToken('');
      setTgSuccess('Telegram muvaffaqiyatli ulandi!');
      setTimeout(() => setTgSuccess(''), 4000);
    } catch {
      setTgError("Token noto'g'ri yoki muddati o'tgan. Botdan yangi token oling.");
    } finally {
      setTgConnecting(false);
    }
  };

  const handleTgDisconnect = async () => {
    setTgDisconnecting(true);
    setTgError('');
    try {
      await disconnectMyTelegram();
      patchUser({ telegram_user_id: null });
      setTgSuccess('Telegram ulanishi uzildi.');
      setTimeout(() => setTgSuccess(''), 3000);
    } catch {
      setTgError('Uzishda xatolik yuz berdi.');
    } finally {
      setTgDisconnecting(false);
    }
  };

  if (loading) return <PageSpinner />;

  const role = djangoUser?.role;
  const photoUrl = djangoUser?.photo ?? null;

  return (
    <div className="p-6 lg:p-8 max-w-2xl">
      <PageHeader title="Profilim" subtitle="Shaxsiy ma'lumotlaringizni boshqaring" />

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-2xl px-4 py-3 mb-6"
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          Ma'lumotlar muvaffaqiyatli saqlandi
        </motion.div>
      )}

      <Card padding="lg">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 pb-8 border-b border-slate-100">
          <div className="relative">
            <Avatar src={photoUrl} name={form.name} size="xl" />
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            <button
              className="absolute bottom-0 right-0 w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-500 hover:text-purple-600 shadow-sm transition-colors disabled:opacity-50"
              onClick={() => fileInputRef.current?.click()}
              disabled={photoUploading}
            >
              {photoUploading
                ? <div className="w-3 h-3 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                : <Camera className="w-4 h-4" />}
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">{form.name}</h2>
            <p className="text-sm text-slate-500 mt-0.5">{djangoUser?.email}</p>
            <p className="text-xs text-purple-600 font-medium mt-1 capitalize">
              {role === 'parent' ? 'Ota-ona' : role === 'nanny' ? 'Enaga' : 'Admin'}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <Input
            label="Ism familiya"
            icon={<UserIcon className="w-4 h-4" />}
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            disabled={!isEditing}
            placeholder="Aziz Karimov"
          />
          <Input
            label="Email"
            icon={<Mail className="w-4 h-4" />}
            value={djangoUser?.email || ''}
            disabled
            hint="Email o'zgartirib bo'lmaydi"
          />
          <Input
            label="Telefon raqam"
            icon={<Phone className="w-4 h-4" />}
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            disabled={!isEditing}
            placeholder="+998 90 123 45 67"
          />
        </div>

        <div className="flex items-center gap-3 mt-8">
          {!isEditing ? (
            <Button onClick={() => setEditing(true)}>Tahrirlash</Button>
          ) : (
            <>
              <Button onClick={handleSave} loading={saving}>Saqlash</Button>
              <Button variant="outline" onClick={() => setEditing(false)}>Bekor qilish</Button>
            </>
          )}
        </div>
      </Card>
      <Card padding="lg" className="mt-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-brand-700" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">Telegram ulash</h3>
            <p className="text-xs text-slate-500">Bildirishnomalarni Telegram orqali oling</p>
          </div>
        </div>

        {tgError && (
          <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4">
            {tgError}
          </div>
        )}
        {tgSuccess && (
          <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 mb-4">
            <ShieldCheck className="w-4 h-4 shrink-0" />{tgSuccess}
          </div>
        )}

        {djangoUser?.telegram_user_id ? (
          <div className="flex items-center justify-between p-4 bg-brand-50/80 rounded-xl border border-brand-200/70">
            <div className="flex items-center gap-3">
              <Link2 className="w-5 h-5 text-brand-700" />
              <div>
                <p className="text-sm font-medium text-slate-900">Telegram ulangan ✓</p>
                <p className="text-xs text-slate-500">ID: {djangoUser.telegram_user_id}</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handleTgDisconnect} loading={tgDisconnecting}>
              <Unlink className="w-4 h-4 mr-1.5" />Uzish
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-600 space-y-1.5">
              <p className="font-medium text-slate-700">Qanday ulash kerak?</p>
              <p>1. <a href="https://t.me/Enagamuzbot" target="_blank" rel="noreferrer" className="text-brand-700 font-semibold underline">@Enagamuzbot</a> ga o'ting</p>
              <p>2. <code className="bg-slate-200 px-1 rounded">/connect</code> buyrug'ini yuboring</p>
              <p>3. Tokenni quyidagi maydonga kiriting</p>
            </div>
            <div className="flex gap-3">
              <Input
                placeholder="Token (masalan: 4dEMJqZD...)"
                value={tgToken}
                onChange={e => setTgToken(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleTgConnect()}
              />
              <Button onClick={handleTgConnect} loading={tgConnecting} disabled={!tgToken.trim()}>
                Ulash
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
