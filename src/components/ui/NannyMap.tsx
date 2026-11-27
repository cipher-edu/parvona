import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BadgeCheck, MapPin, Star } from 'lucide-react';
import { Nanny } from '../../api/types';
import { formatHourlyRate, SKILL_LABELS } from '../../api/nannies';

function createDashboardPin(rate: number, verified: boolean) {
  const short = rate >= 1000 ? `${Math.round(rate / 1000)}k` : String(rate);
  const border = verified ? '#6d28d9' : '#cbd5e1';
  const dot = verified
    ? '<span style="width:6px;height:6px;border-radius:9999px;background:#7c3aed;display:inline-block;"></span>'
    : '';
  return L.divIcon({
    className: 'parvona-pin-wrap',
    iconSize: [88, 30],
    iconAnchor: [44, 15],
    popupAnchor: [0, -15],
    html: `
      <div style="display:flex;align-items:center;justify-content:center;gap:4px;padding:4px 9px;border-radius:9999px;background:#ffffff;color:#0f172a;border:1.5px solid ${border};font-family:inherit;font-size:11.5px;font-weight:800;white-space:nowrap;box-shadow:0 6px 16px -4px rgba(76,29,149,0.25);">
        ${dot}
        <span>${short} so'm</span>
      </div>
    `,
  });
}

function FitBounds({ nannies }: { nannies: Nanny[] }) {
  const map = useMap();
  useEffect(() => {
    const pts = nannies
      .filter(n => n.latitude && n.longitude)
      .map(n => [n.latitude!, n.longitude!] as [number, number]);
    if (pts.length > 0) {
      map.fitBounds(pts, { padding: [44, 44], maxZoom: 13 });
    }
  }, [nannies, map]);
  return null;
}

interface NannyMapProps {
  nannies: Nanny[];
  onSelect: (n: Nanny) => void;
}

export function NannyMap({ nannies, onSelect }: NannyMapProps) {
  const withGeo = useMemo(() => nannies.filter(n => n.latitude && n.longitude), [nannies]);

  return (
    <div className="parvona-map relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-brand-sm h-[520px] bg-slate-100">
      <MapContainer
        center={[40.1, 65.38]}
        zoom={6}
        className="h-full w-full"
        zoomControl
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <FitBounds nannies={withGeo} />
        {withGeo.map(n => (
          <React.Fragment key={n.id}>
            <Marker
              position={[n.latitude!, n.longitude!]}
              icon={createDashboardPin(n.hourly_rate, n.is_verified)}
            >
              <Popup minWidth={210}>
                <div className="py-1">
                  <div className="font-bold text-slate-900 text-sm">{n.user.name}</div>
                  <div className="text-xs text-slate-500 mb-1.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{n.location_name || 'Navoiy'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs mb-2">
                    <span className="inline-flex items-center gap-1 text-sun-500 font-semibold">
                      <Star className="w-3 h-3 fill-sun-400 text-sun-500" />
                      {parseFloat(n.rating).toFixed(1)}
                    </span>
                    <span className="text-brand-700 font-bold tabular">{formatHourlyRate(n.hourly_rate)}/soat</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {(n.skills as string[]).slice(0, 2).map(s => (
                      <span key={s} className="text-[10px] bg-brand-50 text-brand-800 px-2 py-0.5 rounded-full font-medium">
                        {SKILL_LABELS[s] || s}
                      </span>
                    ))}
                  </div>
                  {n.is_verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-semibold">
                      <BadgeCheck className="w-3 h-3" /> Tasdiqlangan
                    </span>
                  )}
                  <button
                    onClick={() => onSelect(n)}
                    className="mt-2.5 w-full text-xs bg-brand-700 hover:bg-brand-800 text-white rounded-xl px-3 py-2 font-semibold transition-colors"
                  >
                    Batafsil ko'rish
                  </button>
                </div>
              </Popup>
            </Marker>
            <Circle
              center={[n.latitude!, n.longitude!]}
              radius={2500}
              pathOptions={{ color: '#7c3aed', fillColor: '#7c3aed', fillOpacity: 0.06, weight: 1 }}
            />
          </React.Fragment>
        ))}
      </MapContainer>

      {withGeo.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-[400] flex items-center justify-center bg-slate-50/75 backdrop-blur-xs">
          <div className="rounded-2xl bg-white border border-slate-200 px-5 py-4 shadow-brand-sm text-center">
            <MapPin className="w-5 h-5 text-brand-700 mx-auto mb-1.5" />
            <p className="text-sm font-semibold text-slate-700">Xaritada ko'rsatiladigan mutaxassislar yo'q</p>
          </div>
        </div>
      )}
    </div>
  );
}
