import React from 'react';
import { motion } from 'motion/react';
import { MapContainer, TileLayer, Circle, CircleMarker, Popup } from 'react-leaflet';
import { Star } from 'lucide-react';
import { DisplayNanny } from './types';

interface MapSectionProps {
  nannies: DisplayNanny[];
}

export function MapSection({ nannies }: MapSectionProps) {
  return (
    <section id="xarita" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Bizning enagalarimiz xaritada
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            O'zingizga eng yaqin bo'lgan mutaxassislarni toping va ularning xizmat ko'rsatish hududlari bilan tanishing.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="h-[500px] w-full rounded-3xl overflow-hidden shadow-purple-md border border-slate-200 relative z-0"
        >
          <MapContainer
            center={[40.5, 67.0]}
            zoom={6}
            scrollWheelZoom={false}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {nannies.map((nanny) => (
              nanny.coordinates && (
                <React.Fragment key={nanny.id}>
                  <CircleMarker
                    center={nanny.coordinates}
                    radius={8}
                    pathOptions={{ color: '#9333ea', fillColor: '#9333ea', fillOpacity: 1 }}
                  >
                    <Popup>
                      <div className="p-1 min-w-[150px]">
                        <div className="flex items-center gap-3 mb-2">
                          <img src={nanny.imageUrl} alt={nanny.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <h4 className="font-bold text-slate-900 leading-tight">{nanny.name}</h4>
                            <div className="flex items-center gap-1 text-amber-500 text-xs mt-0.5">
                              <Star className="w-3 h-3 fill-amber-500" />
                              <span>{nanny.rating}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 mb-1">{nanny.locationName}</p>
                        <p className="text-sm text-purple-600 font-bold">{nanny.hourlyRate}<span className="text-xs text-slate-500 font-normal">/soat</span></p>
                      </div>
                    </Popup>
                  </CircleMarker>
                  <Circle
                    center={nanny.coordinates}
                    radius={4000}
                    pathOptions={{ fillColor: '#9333ea', color: '#7e22ce', fillOpacity: 0.1, weight: 1 }}
                  />
                </React.Fragment>
              )
            ))}
          </MapContainer>
        </motion.div>
      </div>
    </section>
  );
}
