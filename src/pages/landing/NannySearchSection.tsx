import { Dispatch, SetStateAction, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ArrowUpDown,
  Star,
  Banknote,
  Award,
  GraduationCap,
  MapPin,
  BadgeCheck,
  RotateCcw,
  Filter,
  ChevronLeft,
  ArrowUp,
  ArrowDown,
  Sparkles,
  MessageSquareQuote,
} from 'lucide-react';
import { SKILL_LABELS } from '../../api/nannies';
import { NannyCard } from './NannyCard';
import { DisplayNanny, NannyFilterState, PAGE_SIZE } from './types';

const SORT_OPTIONS = [
  { value: '-rating',      label: 'Reyting',     icon: <Star      className="w-3 h-3" /> },
  { value: 'hourly_rate',  label: 'Narx ↑',      icon: <ArrowUp   className="w-3 h-3" /> },
  { value: '-hourly_rate', label: 'Narx ↓',      icon: <ArrowDown className="w-3 h-3" /> },
  { value: '-experience',  label: 'Tajriba',      icon: <Award     className="w-3 h-3" /> },
  { value: '-created_at',  label: 'Yangi',        icon: <Sparkles  className="w-3 h-3" /> },
  { value: '-reviews_count', label: 'Sharhlar',   icon: <MessageSquareQuote className="w-3 h-3" /> },
];

const PRICE_PRESETS = [
  { label: '<30 000',    min: 0,      max: 30000  },
  { label: '30–50 000',  min: 30000,  max: 50000  },
  { label: '50–80 000',  min: 50000,  max: 80000  },
  { label: '80 000+',    min: 80000,  max: 0      },
];

const EXP_OPTIONS = [
  { value: 0, label: 'Bari'  },
  { value: 1, label: '1+ yil' },
  { value: 3, label: '3+ yil' },
  { value: 5, label: '5+ yil' },
];

interface NannySearchSectionProps {
  apiNannies: DisplayNanny[];
  totalNannies: number;
  apiNanniesLoading: boolean;
  filterDraft: NannyFilterState;
  setFilterDraft: Dispatch<SetStateAction<NannyFilterState>>;
  setNannyFilter: Dispatch<SetStateAction<NannyFilterState>>;
  setNannyPage: Dispatch<SetStateAction<number>>;
  loadNannies: (f?: NannyFilterState, page?: number) => void;
  handleDraftSearch: (value: string) => void;
  resetFilter: () => void;
  activeFilterCount: number;
  nannyPage: number;
  geoLoading: boolean;
  geoError: string;
  handleGeoLocate: () => void;
  goToPage: (p: number) => void;
  isAuthenticated: boolean;
  onSelectNanny: (nanny: DisplayNanny) => void;
  onBookNanny: (nanny: DisplayNanny) => void;
  onRequireAuth: () => void;
}

export function NannySearchSection({
  apiNannies, totalNannies, apiNanniesLoading,
  filterDraft, setFilterDraft, setNannyFilter, setNannyPage, loadNannies,
  handleDraftSearch, resetFilter, activeFilterCount, nannyPage,
  geoLoading, geoError, handleGeoLocate, goToPage,
  isAuthenticated, onSelectNanny, onBookNanny, onRequireAuth,
}: NannySearchSectionProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const displayNannies = apiNannies;

  return (
    <section id="enagalar" className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 tracking-tight"
          >
            Barcha enagalar
          </motion.h2>
          <p className="text-slate-500 text-base">
            {apiNanniesLoading ? 'Qidirilmoqda...' : `${totalNannies} ta enaga topildi`}
          </p>
        </div>

        <div className="flex gap-6 items-start">

          {/* ── Filter sidebar (desktop) ── */}
          <aside className="hidden lg:flex w-[400px] shrink-0 flex-col bg-white rounded-2xl border border-slate-100 shadow-purple-sm sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">

            {/* Search */}
            <div className="px-5 pt-5 pb-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filterDraft.search}
                  onChange={e => handleDraftSearch(e.target.value)}
                  placeholder="Ism yoki joylashuv..."
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent bg-slate-50 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div className="px-5 space-y-5 pb-4 flex-1">

              {/* Saralash */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <ArrowUpDown className="w-3.5 h-3.5" /> Saralash tartibi
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {SORT_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        const next = { ...filterDraft, ordering: opt.value };
                        setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                      }}
                      className={`px-2 py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 flex items-center gap-1.5 justify-center ${
                        filterDraft.ordering === opt.value
                          ? 'bg-purple-600 text-white shadow-purple-sm'
                          : 'bg-slate-50 text-slate-600 hover:bg-purple-50 hover:text-purple-700'
                      }`}
                    >
                      {opt.icon} {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reyting */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5" /> Minimal reyting
                </p>
                <div className="flex gap-1.5">
                  {[0, 3, 4, 5].map(r => (
                    <button
                      key={r}
                      onClick={() => {
                        const next = { ...filterDraft, minRating: filterDraft.minRating === r ? 0 : r };
                        setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                      }}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 border ${
                        filterDraft.minRating === r
                          ? 'bg-amber-400 text-white border-amber-400 shadow-purple-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-amber-300 hover:text-amber-600'
                      }`}
                    >
                      {r === 0 ? 'Bari' : `${r}★+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Narx */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Banknote className="w-3.5 h-3.5" /> Soatlik narx (so'm)
                </p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {PRICE_PRESETS.map(p => {
                    const active = filterDraft.minRate === String(p.min) && filterDraft.maxRate === String(p.max || '');
                    return (
                      <button
                        key={p.label}
                        onClick={() => {
                          const next = { ...filterDraft, minRate: String(p.min), maxRate: String(p.max || '') };
                          setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                        }}
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 border ${
                          active
                            ? 'bg-purple-600 text-white border-purple-600 shadow-purple-sm'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:text-purple-700'
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={filterDraft.minRate}
                    onChange={e => setFilterDraft(d => ({ ...d, minRate: e.target.value }))}
                    onBlur={() => { setNannyFilter(filterDraft); setNannyPage(1); loadNannies(filterDraft, 1); }}
                    placeholder="Min narx"
                    min={0}
                    className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
                  />
                  <span className="text-slate-300">—</span>
                  <input
                    type="number"
                    value={filterDraft.maxRate}
                    onChange={e => setFilterDraft(d => ({ ...d, maxRate: e.target.value }))}
                    onBlur={() => { setNannyFilter(filterDraft); setNannyPage(1); loadNannies(filterDraft, 1); }}
                    placeholder="Max narx"
                    min={0}
                    className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Tajriba */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" /> Minimal tajriba
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {EXP_OPTIONS.map(o => (
                    <button
                      key={o.value}
                      onClick={() => {
                        const next = { ...filterDraft, minExp: filterDraft.minExp === o.value ? 0 : o.value };
                        setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                      }}
                      className={`py-2 rounded-xl text-xs font-semibold transition-all active:scale-95 border ${
                        filterDraft.minExp === o.value
                          ? 'bg-purple-600 text-white border-purple-600 shadow-purple-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:text-purple-700'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ko'nikmalar */}
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5" /> Ko'nikmalar
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(SKILL_LABELS).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => {
                        const next = { ...filterDraft, skill: filterDraft.skill === key ? '' : key };
                        setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                      }}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 border ${
                        filterDraft.skill === key
                          ? 'bg-purple-600 text-white border-purple-600 shadow-purple-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300 hover:text-purple-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Geolokatsiya */}
              <div className="rounded-xl border border-blue-100 bg-blue-50 overflow-hidden">
                <div className="flex items-center justify-between py-3 px-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Menga yaqin enagalar</p>
                      <p className="text-[10px] text-slate-500">GPS orqali aniqlash</p>
                    </div>
                  </div>
                  <button
                    onClick={handleGeoLocate}
                    disabled={geoLoading}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                      filterDraft.lat
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-blue-200 text-blue-600 hover:bg-blue-100'
                    } disabled:opacity-50`}
                  >
                    {geoLoading ? (
                      <span className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <MapPin className="w-3 h-3" />
                    )}
                    {filterDraft.lat ? 'Faol' : 'Aniqlash'}
                  </button>
                </div>
                {filterDraft.lat && (
                  <div className="px-4 pb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-slate-500">Radius: <b className="text-slate-700">{filterDraft.radiusKm} km</b></span>
                      <button
                        onClick={() => {
                          const next = { ...filterDraft, lat: null, lon: null, radiusKm: 10 };
                          setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                        }}
                        className="text-[10px] text-red-400 hover:text-red-600 font-semibold"
                      >
                        O'chirish
                      </button>
                    </div>
                    <input
                      type="range" min={1} max={50} step={1}
                      value={filterDraft.radiusKm}
                      onChange={e => setFilterDraft(d => ({ ...d, radiusKm: +e.target.value }))}
                      onMouseUp={() => { setNannyFilter(filterDraft); setNannyPage(1); loadNannies(filterDraft, 1); }}
                      onTouchEnd={() => { setNannyFilter(filterDraft); setNannyPage(1); loadNannies(filterDraft, 1); }}
                      className="w-full accent-blue-600"
                    />
                    <div className="flex justify-between text-[9px] text-slate-400 mt-0.5">
                      <span>1 km</span><span>25 km</span><span>50 km</span>
                    </div>
                  </div>
                )}
                {geoError && (
                  <p className="px-4 pb-3 text-[10px] text-red-500 font-medium">{geoError}</p>
                )}
              </div>

              {/* Tasdiqlangan */}
              <div className="flex items-center justify-between py-3 px-4 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center gap-2">
                  <BadgeCheck className="w-4 h-4 text-green-600 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-slate-800">Faqat tasdiqlangan</p>
                    <p className="text-[10px] text-slate-500">Admin tekshirgan enagalar</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const next = { ...filterDraft, isVerified: !filterDraft.isVerified };
                    setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1);
                  }}
                  className={`relative rounded-full transition-colors duration-200 ${filterDraft.isVerified ? 'bg-green-500' : 'bg-slate-200'}`}
                  style={{ width: '40px', height: '22px', minWidth: '40px' }}
                >
                  <span className={`absolute top-0.5 bg-white rounded-full shadow transition-all duration-200 ${filterDraft.isVerified ? 'left-[18px]' : 'left-0.5'}`} style={{ width: '18px', height: '18px' }} />
                </button>
              </div>

            </div>

            {/* Reset */}
            <div className="px-5 py-4 border-t border-slate-100 shrink-0">
              {activeFilterCount > 0 && (
                <button
                  onClick={resetFilter}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Tozalash ({activeFilterCount})
                </button>
              )}
            </div>
          </aside>

          {/* ── Results ── */}
          <div className="flex-1 min-w-0">

            {/* Mobile: search + filter toggle */}
            <div className="lg:hidden mb-4 flex gap-2">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={filterDraft.search}
                  onChange={e => handleDraftSearch(e.target.value)}
                  placeholder="Qidirish..."
                  className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
              </div>
              <button
                onClick={() => setIsFilterOpen(f => !f)}
                className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all active:scale-95 ${
                  isFilterOpen || activeFilterCount > 0
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filtr
                {activeFilterCount > 0 && (
                  <span className="bg-white text-purple-600 text-[10px] font-extrabold rounded-full w-4 h-4 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile filter panel */}
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="lg:hidden overflow-hidden bg-white rounded-2xl border border-slate-100 mb-4"
                >
                  <div className="px-4 py-4 space-y-4">
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Saralash</p>
                      <div className="flex flex-wrap gap-1.5">
                        {SORT_OPTIONS.map(opt => (
                          <button key={opt.value}
                            onClick={() => { const next = { ...filterDraft, ordering: opt.value }; setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1); }}
                            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1 ${filterDraft.ordering === opt.value ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                            {opt.icon} {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Reyting</p>
                      <div className="flex gap-1.5">
                        {[0, 3, 4, 5].map(r => (
                          <button key={r} onClick={() => { const next = { ...filterDraft, minRating: filterDraft.minRating === r ? 0 : r }; setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1); }}
                            className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${filterDraft.minRating === r ? 'bg-amber-400 text-white border-amber-400' : 'bg-white text-slate-600 border-slate-200'}`}>
                            {r === 0 ? 'Bari' : `${r}★+`}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Narx</p>
                      <div className="flex flex-wrap gap-1.5">
                        {PRICE_PRESETS.map(p => {
                          const active = filterDraft.minRate === String(p.min) && filterDraft.maxRate === String(p.max || '');
                          return (
                            <button key={p.label} onClick={() => { const next = { ...filterDraft, minRate: String(p.min), maxRate: String(p.max || '') }; setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1); }}
                              className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${active ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                              {p.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Tajriba</p>
                      <div className="flex gap-1.5">
                        {EXP_OPTIONS.map(o => (
                          <button key={o.value} onClick={() => { const next = { ...filterDraft, minExp: filterDraft.minExp === o.value ? 0 : o.value }; setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1); }}
                            className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${filterDraft.minExp === o.value ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                            {o.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Ko'nikmalar</p>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(SKILL_LABELS).map(([key, label]) => (
                          <button key={key} onClick={() => { const next = { ...filterDraft, skill: filterDraft.skill === key ? '' : key }; setFilterDraft(next); setNannyFilter(next); setNannyPage(1); loadNannies(next, 1); }}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${filterDraft.skill === key ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200'}`}>
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                    {activeFilterCount > 0 && (
                      <button onClick={resetFilter} className="w-full text-xs text-red-500 font-semibold py-2 hover:bg-red-50 rounded-xl transition-colors flex items-center justify-center gap-1.5">
                        <RotateCcw className="w-3.5 h-3.5" /> Tozalash
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active filters bar */}
            {activeFilterCount > 0 && (
              <div className="mb-4 px-4 py-2.5 bg-purple-50 border border-purple-100 rounded-2xl flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-purple-700">Faol filtrlar:</span>
                {filterDraft.minRating > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">
                    <Star className="w-3 h-3" /> {filterDraft.minRating}★+
                  </span>
                )}
                {(filterDraft.minRate || filterDraft.maxRate) && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                    <Banknote className="w-3 h-3" /> {filterDraft.minRate || '0'} – {filterDraft.maxRate || '∞'} so'm
                  </span>
                )}
                {filterDraft.minExp > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    <Award className="w-3 h-3" /> {filterDraft.minExp}+ yil
                  </span>
                )}
                {filterDraft.skill && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
                    <GraduationCap className="w-3 h-3" /> {SKILL_LABELS[filterDraft.skill] || filterDraft.skill}
                  </span>
                )}
                {filterDraft.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    <BadgeCheck className="w-3 h-3" /> Tasdiqlangan
                  </span>
                )}
                {filterDraft.ordering !== '-rating' && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold">
                    <ArrowUpDown className="w-3 h-3" /> {SORT_OPTIONS.find(o => o.value === filterDraft.ordering)?.label}
                  </span>
                )}
                {filterDraft.lat && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    <MapPin className="w-3 h-3" /> {filterDraft.radiusKm} km atrofida
                  </span>
                )}
                <button onClick={resetFilter} className="ml-auto text-xs text-red-400 hover:text-red-600 font-semibold flex items-center gap-1 transition-colors">
                  <RotateCcw className="w-3 h-3" /> Tozalash
                </button>
              </div>
            )}

            {/* Loading skeleton */}
            {apiNanniesLoading && (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 animate-pulse">
                    <div className="flex gap-3 mb-3">
                      <div className="w-14 h-14 bg-slate-200 rounded-xl shrink-0" />
                      <div className="flex-1 space-y-2 pt-1">
                        <div className="h-4 bg-slate-200 rounded-lg w-3/4" />
                        <div className="h-3 bg-slate-100 rounded-lg w-1/2" />
                        <div className="h-3 bg-slate-100 rounded-lg w-2/3" />
                      </div>
                    </div>
                    <div className="flex gap-1.5 mb-3">
                      <div className="h-5 bg-slate-100 rounded-full w-16" />
                      <div className="h-5 bg-slate-100 rounded-full w-14" />
                    </div>
                    <div className="h-9 bg-slate-100 rounded-xl" />
                  </div>
                ))}
              </div>
            )}

            {/* Empty state */}
            {!apiNanniesLoading && displayNannies.length === 0 && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-slate-800 font-bold text-lg mb-1">Enaga topilmadi</p>
                <p className="text-sm text-slate-400 mb-5">Filtr shartlarini o'zgartirib ko'ring</p>
                <button onClick={resetFilter} className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 text-white text-sm font-bold rounded-xl hover:bg-purple-700 transition-colors active:scale-95">
                  <RotateCcw className="w-4 h-4" /> Filtrlarni tozalash
                </button>
              </div>
            )}

            {/* Grid */}
            {!apiNanniesLoading && displayNannies.length > 0 && (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayNannies.map(nanny => (
                  <NannyCard
                    key={nanny.id}
                    nanny={nanny}
                    onSelect={() => onSelectNanny(nanny)}
                    onBook={() => {
                      if (!isAuthenticated) { onRequireAuth(); return; }
                      onBookNanny(nanny);
                    }}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {!apiNanniesLoading && totalNannies > PAGE_SIZE && (() => {
              const totalPages = Math.ceil(totalNannies / PAGE_SIZE);
              const pages: (number | '...')[] = [];
              if (totalPages <= 7) {
                for (let i = 1; i <= totalPages; i++) pages.push(i);
              } else {
                pages.push(1);
                if (nannyPage > 3) pages.push('...');
                for (let i = Math.max(2, nannyPage - 1); i <= Math.min(totalPages - 1, nannyPage + 1); i++) pages.push(i);
                if (nannyPage < totalPages - 2) pages.push('...');
                pages.push(totalPages);
              }
              return (
                <div className="mt-8 flex items-center justify-center gap-1.5">
                  <button
                    disabled={nannyPage === 1}
                    onClick={() => goToPage(nannyPage - 1)}
                    className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {pages.map((p, i) =>
                    p === '...' ? (
                      <span key={`dots-${i}`} className="w-9 h-9 flex items-center justify-center text-slate-400 text-sm">…</span>
                    ) : (
                      <button
                        key={p}
                        onClick={() => goToPage(p as number)}
                        className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all border ${
                          nannyPage === p
                            ? 'bg-purple-600 text-white border-purple-600 shadow-purple-sm'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200'
                        }`}
                      >
                        {p}
                      </button>
                    )
                  )}
                  <button
                    disabled={nannyPage === totalPages}
                    onClick={() => goToPage(nannyPage + 1)}
                    className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all rotate-180"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              );
            })()}

          </div>
        </div>
      </div>
    </section>
  );
}
