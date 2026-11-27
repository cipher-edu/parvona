import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import L from 'leaflet';
import { Circle, CircleMarker, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  LocateFixed,
  MapPin,
  Maximize2,
  Star,
  X,
} from 'lucide-react';
import { ServiceArt } from '../../components/ui/ServiceArt';
import type { DisplayNanny } from './types';

interface MapSectionProps {
  nannies: DisplayNanny[];
}

const REGIONS = [
  { id: 'all',       label: "O'zbekiston", center: [40.45, 65.8] as [number, number], zoom: 6 },
  { id: 'navoiy',    label: 'Navoiy',      center: [40.09, 65.38] as [number, number], zoom: 12 },
  { id: 'toshkent',  label: 'Toshkent',    center: [41.30, 69.24] as [number, number], zoom: 11 },
  { id: 'samarqand', label: 'Samarqand',   center: [39.65, 66.96] as [number, number], zoom: 12 },
];

const RADII = [
  { value: 2000, label: '2 km' },
  { value: 5000, label: '5 km' },
  { value: 10000, label: '10 km' },
];

function formatShortRate(rate: number): string {
  if (rate >= 1000) return `${Math.round(rate / 1000)}k`;
  return String(rate);
}

function createPricePin(rate: number, active: boolean, verified: boolean) {
  const label = `${formatShortRate(rate)} so'm`;
  const bg = active ? '#5b21b6' : '#ffffff';
  const fg = active ? '#ffffff' : '#0f172a';
  const border = active ? '#4c1d95' : verified ? '#7c3aed' : '#cbd5e1';
  const scale = active ? 'transform: scale(1.08);' : '';
  const dot = verified
    ? `<span style="width:6px;height:6px;border-radius:9999px;background:${active ? '#fcd34d' : '#7c3aed'};display:inline-block;flex-shrink:0;"></span>`
    : '';

  return L.divIcon({
    className: 'parvona-pin-wrap',
    iconSize: [96, 32],
    iconAnchor: [48, 16],
    popupAnchor: [0, -16],
    html: `
      <div style="display:flex;align-items:center;justify-content:center;gap:5px;padding:5px 10px;border-radius:9999px;background:${bg};color:${fg};border:1.5px solid ${border};font-family:inherit;font-size:12px;font-weight:800;white-space:nowrap;box-shadow:0 8px 20px -4px rgba(76,29,149,0.28);transition:transform 0.2s ease;${scale}">
        ${dot}
        <span>${label}</span>
      </div>
    `,
  });
}

function MapViewportController({
  target,
  fitTrigger,
  points,
}: {
  target: { center: [number, number]; zoom: number };
  fitTrigger: number;
  points: [number, number][];
}) {
  const map = useMap();

  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 300);
    return () => clearTimeout(t);
  }, [map]);

  useEffect(() => {
    map.flyTo(target.center, target.zoom, { duration: 0.75 });
  }, [map, target.center, target.zoom]);

  useEffect(() => {
    if (fitTrigger === 0 || points.length === 0) return;
    map.fitBounds(points, { padding: [48, 48], maxZoom: 13, animate: true });
  }, [fitTrigger, map, points]);

  return null;
}

export function MapSection({ nannies }: MapSectionProps) {
  const reduce = useReducedMotion();
  const [regionId, setRegionId] = useState('navoiy');
  const [radiusMeters, setRadiusMeters] = useState(5000);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [fitTrigger, setFitTrigger] = useState(0);
  const [userPos, setUserPos] = useState<[number, number] | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  const withCoords = useMemo(() => nannies.filter(n => n.coordinates !== null), [nannies]);
  const allPoints = useMemo(
    () => withCoords.map(n => n.coordinates!).filter(Boolean),
    [withCoords],
  );

  const selected = useMemo(
    () => withCoords.find(n => n.id === selectedId) ?? null,
    [withCoords, selectedId],
  );

  const [viewport, setViewport] = useState<{ center: [number, number]; zoom: number }>(() => {
    const r = REGIONS[1];
    return { center: r.center, zoom: r.zoom };
  });

  const handleSelectRegion = (id: string) => {
    const r = REGIONS.find(x => x.id === id) ?? REGIONS[0];
    setRegionId(id);
    setSelectedId(null);
    setViewport({ center: r.center, zoom: r.zoom });
  };

  const handlePickNanny = (n: DisplayNanny) => {
    setSelectedId(n.id);
    if (n.coordinates) {
      setViewport({ center: n.coordinates, zoom: 13 });
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setGeoError("Brauzeringiz joylashuvni qo'llab-quvvatlamaydi");
      return;
    }
    setGeoLoading(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      pos => {
        const coords: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setUserPos(coords);
        setViewport({ center: coords, zoom: 13 });
        setGeoLoading(false);
      },
      () => {
        setGeoError('Joylashuvga ruxsat berilmadi');
        setGeoLoading(false);
      },
      { timeout: 8000 },
    );
  };

  return (
    <section id="xarita" className="py-20 lg:py-28 bg-slate-50 border-b border-slate-200/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sarlavha va boshqaruv paneli */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-slate-900">
              Sizga eng yaqin mutaxassislar xaritada
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[56ch]">
              Hududiy qamrov va xizmat radiusini ko'ring. Ro'yxatdan yoki xaritadan mutaxassisni tanlab profilga o'ting.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-2">
            {REGIONS.map(r => (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRegion(r.id)}
                className={`h-9 px-3.5 rounded-full text-xs font-semibold border transition-colors ${regionId === r.id ? 'bg-brand-700 border-brand-700 text-white shadow-brand-sm' : 'bg-white border-slate-300 text-slate-700 hover:border-brand-300'}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interaktiv Double-Bezel Split Xarita */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className="p-2 rounded-[2.25rem] bg-brand-900/[0.045] ring-1 ring-brand-900/10"
        >
          <div className="rounded-[calc(2.25rem-0.5rem)] bg-white border border-slate-200/80 shadow-brand-md overflow-hidden grid lg:grid-cols-[21rem_1fr]">
            {/* Chap panel: xaritadagi mutaxassislar ro'yxati + radius boshqaruvi */}
            <div className="border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-col bg-slate-50/60 max-h-[300px] lg:max-h-[560px]">
              <div className="p-4 border-b border-slate-200/80 bg-white space-y-3 shrink-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 inline-flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-brand-700" aria-hidden />
                    {withCoords.length > 0
                      ? `${withCoords.length} ta nuqta faol`
                      : 'Hududiy ko‘rinish'}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleLocateMe}
                      disabled={geoLoading}
                      title="Mening joylashuvim"
                      className="h-8 px-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-brand-50 hover:border-brand-300 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 transition-colors"
                    >
                      <LocateFixed className="w-3.5 h-3.5 text-brand-700" aria-hidden />
                      {geoLoading ? '...' : 'Men'}
                    </button>
                    {allPoints.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setFitTrigger(t => t + 1)}
                        title="Barcha nuqtalarni sig'dirish"
                        className="h-8 w-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-brand-50 hover:border-brand-300 text-slate-700 inline-flex items-center justify-center transition-colors"
                        aria-label="Barcha mutaxassislarni xaritada ko'rsatish"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden />
                      </button>
                    )}
                  </div>
                </div>

                {/* Xizmat radiusi tanlash */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-500">Xizmat radiusi:</span>
                  <div className="inline-flex rounded-lg bg-slate-100 p-0.5">
                    {RADII.map(r => (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => setRadiusMeters(r.value)}
                        className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-colors ${radiusMeters === r.value ? 'bg-white text-brand-800 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                {geoError && (
                  <p className="text-[11px] font-medium text-red-600" role="alert">{geoError}</p>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {withCoords.length > 0 ? (
                  withCoords.map(n => {
                    const active = n.id === selectedId;
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => handlePickNanny(n)}
                        className={[
                          'w-full text-left rounded-2xl p-3 border transition-all duration-200 flex items-center gap-3',
                          active
                            ? 'bg-brand-50/90 border-brand-500 shadow-brand-sm'
                            : 'bg-white border-slate-200/80 hover:border-brand-300',
                        ].join(' ')}
                      >
                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-brand-50 shrink-0">
                          {n.imageUrl ? (
                            <img src={n.imageUrl} alt={n.name} className="w-full h-full object-cover" />
                          ) : (
                            <ServiceArt slug={n.category?.slug} tone={n.category?.tone} className="w-full h-full" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {n.name}
                              {n.isVerified && (
                                <BadgeCheck className="inline w-3.5 h-3.5 ml-1 text-brand-600 -mt-0.5" aria-label="Tasdiqlangan" />
                              )}
                            </p>
                            <span className="inline-flex items-center gap-0.5 text-xs font-bold tabular text-slate-700 shrink-0">
                              <Star className="w-3 h-3 text-sun-500 fill-sun-400" aria-hidden />
                              {n.reviews > 0 ? n.rating.toFixed(1) : 'Yangi'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 truncate mt-0.5">{n.locationName || 'Navoiy'}</p>
                          <p className="text-xs font-extrabold tabular text-brand-700 mt-1">
                            {n.hourlyRate}/soat
                          </p>
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8">
                    <div className="w-11 h-11 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mb-3">
                      <MapPin className="w-5 h-5" aria-hidden />
                    </div>
                    <p className="text-sm font-bold text-slate-800">Koordinatali profillar kutilmoqda</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Mutaxassislar manzillarini tasdiqlaganda ularning nuqtalari shu yerda ko'rinadi.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* O'ng panel: stilizatsiya qilingan CartoDB Positron Leaflet xaritasi */}
            <div className="parvona-map h-[420px] sm:h-[500px] lg:h-[560px] w-full relative z-0 bg-slate-100">
              <MapContainer
                center={viewport.center}
                zoom={viewport.zoom}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%' }}
              >
                <MapViewportController target={viewport} fitTrigger={fitTrigger} points={allPoints} />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {userPos && (
                  <>
                    <CircleMarker
                      center={userPos}
                      radius={7}
                      pathOptions={{ color: '#ffffff', fillColor: '#4338ca', fillOpacity: 1, weight: 2.5 }}
                    >
                      <Popup>Sizning joylashuvingiz</Popup>
                    </CircleMarker>
                    <Circle
                      center={userPos}
                      radius={10000}
                      pathOptions={{ color: '#4338ca', fillColor: '#6d28d9', fillOpacity: 0.06, weight: 1, dashArray: '4 4' }}
                    />
                  </>
                )}

                {withCoords.map((nanny) => {
                  if (!nanny.coordinates) return null;
                  const active = nanny.id === selectedId;
                  return (
                    <React.Fragment key={nanny.id}>
                      <Marker
                        position={nanny.coordinates}
                        icon={createPricePin(nanny.hourlyRateNum, active, nanny.isVerified)}
                        eventHandlers={{
                          click: () => handlePickNanny(nanny),
                        }}
                      >
                        <Popup>
                          <div className="p-1 min-w-[200px]">
                            <div className="flex items-center gap-3 mb-2">
                              {nanny.imageUrl ? (
                                <img src={nanny.imageUrl} alt={nanny.name} className="w-11 h-11 rounded-xl object-cover shrink-0" />
                              ) : (
                                <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0">
                                  <ServiceArt slug={nanny.category?.slug} tone={nanny.category?.tone} className="w-full h-full" />
                                </div>
                              )}
                              <div className="min-w-0">
                                <h4 className="font-bold text-slate-900 text-sm leading-tight truncate">{nanny.name}</h4>
                                <div className="flex items-center gap-1 text-sun-500 text-xs mt-0.5 font-semibold">
                                  <Star className="w-3 h-3 fill-sun-400 text-sun-500" />
                                  <span>{nanny.reviews > 0 ? nanny.rating.toFixed(1) : 'Yangi'}</span>
                                </div>
                              </div>
                            </div>
                            <p className="text-xs text-slate-600 mb-2 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                              <span className="truncate">{nanny.locationName || 'Navoiy'}</span>
                            </p>
                            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                              <p className="text-sm text-brand-700 font-extrabold tabular">
                                {nanny.hourlyRate}
                                <span className="text-[11px] text-slate-500 font-normal">/soat</span>
                              </p>
                              <Link
                                to={`/provider/${nanny.id}`}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-900"
                              >
                                Profil <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </Popup>
                      </Marker>

                      <Circle
                        center={nanny.coordinates}
                        radius={active ? radiusMeters : Math.min(radiusMeters, 3000)}
                        pathOptions={{
                          fillColor: '#7c3aed',
                          color: active ? '#5b21b6' : '#7c3aed',
                          fillOpacity: active ? 0.14 : 0.05,
                          weight: active ? 1.5 : 1,
                        }}
                      />
                    </React.Fragment>
                  );
                })}
              </MapContainer>

              {/* Tanlangan mutaxassis suzuvchi preview kartasi */}
              <AnimatePresence>
                {selected && (
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
                    transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 z-[400] bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-4 shadow-brand-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Tanlovni yopish"
                      className="absolute top-3 right-3 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-3 pr-7">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-brand-50 shrink-0">
                        {selected.imageUrl ? (
                          <img src={selected.imageUrl} alt={selected.name} className="w-full h-full object-cover" />
                        ) : (
                          <ServiceArt slug={selected.category?.slug} tone={selected.category?.tone} className="w-full h-full" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-sm truncate">
                          {selected.name}
                          {selected.isVerified && (
                            <BadgeCheck className="inline w-4 h-4 ml-1 text-brand-600 -mt-0.5" />
                          )}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{selected.locationName || 'Navoiy'}</p>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[11px] text-slate-500">Soatlik narx</span>
                        <span className="text-base font-extrabold tabular text-brand-800">{selected.hourlyRate}</span>
                      </div>
                      <Link
                        to={`/provider/${selected.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-brand-700 hover:bg-brand-800 text-white text-xs font-semibold px-4 py-2 transition-colors whitespace-nowrap"
                      >
                        Profilni ko'rish <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
