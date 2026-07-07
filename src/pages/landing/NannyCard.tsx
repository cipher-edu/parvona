import { motion } from 'motion/react';
import { Play, Star, Clock, MapPin, BadgeCheck, Calendar } from 'lucide-react';
import { DisplayNanny } from './types';

interface NannyCardProps {
  nanny: DisplayNanny;
  onSelect: () => void;
  onBook: () => void;
}

export function NannyCard({ nanny, onSelect, onBook }: NannyCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={onSelect}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer overflow-hidden group"
    >
      {/* Top: photo + name */}
      <div className="p-4 pb-0 flex items-start gap-3">
        <div className="relative shrink-0">
          <img src={nanny.imageUrl} alt={nanny.name} className="w-14 h-14 rounded-xl object-cover" />
          {nanny.videoUrl && (
            <div className="absolute inset-0 bg-black/50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Play className="w-5 h-5 text-white ml-0.5" />
            </div>
          )}
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-1">
            <h3 className="font-bold text-slate-900 text-sm leading-tight truncate">{nanny.name}</h3>
            <div className="flex items-center gap-0.5 shrink-0">
              {nanny.isPro && (
                <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full text-[10px] font-bold text-white leading-none">
                  ★ Pro
                </span>
              )}
              {nanny.isVerified && (
                <BadgeCheck className="w-4 h-4 text-green-500 mt-0.5" />
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-slate-800">{nanny.rating}</span>
            <span className="text-xs text-slate-400">({nanny.reviews})</span>
          </div>
          <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500">
            <Clock className="w-3 h-3" />
            <span>{nanny.experience}</span>
            {nanny.locationName && (
              <>
                <span className="text-slate-300">·</span>
                <MapPin className="w-3 h-3" />
                <span className="truncate max-w-[80px]">{nanny.locationName}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="px-4 pt-3 flex flex-wrap gap-1.5">
        {nanny.skills.slice(0, 3).map((skill, i) => (
          <span key={i} className="px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full text-[11px] font-medium">
            {skill}
          </span>
        ))}
        {nanny.skills.length > 3 && (
          <span className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded-full text-[11px] font-medium">
            +{nanny.skills.length - 3}
          </span>
        )}
      </div>

      {/* Footer: price + buttons */}
      <div className="px-4 py-3 mt-2 border-t border-slate-50 flex items-center justify-between gap-2">
        <div>
          <span className="font-extrabold text-slate-900 text-sm">{nanny.hourlyRate}</span>
          <span className="text-[11px] text-slate-400">/soat</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={e => { e.stopPropagation(); onBook(); }}
            className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5" />
            Oldindan ko'rish
          </button>
        </div>
      </div>
    </motion.div>
  );
}
