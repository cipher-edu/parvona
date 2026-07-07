import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Circle } from 'react-leaflet';
import {
  ChevronLeft,
  MapPin,
  Star,
  Crown,
  Heart,
  Palette,
  Sparkles,
  Award,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { InterviewVideoPlayer } from '../InterviewVideoPlayer';
import { MapResizer } from '../MapResizer';
import { DisplayNanny } from '../types';
import { Review } from '../../../api/types';

interface NannyProfileModalProps {
  nanny: DisplayNanny | null;
  onClose: () => void;
  reviews: Review[];
  reviewsLoading: boolean;
  isAuthenticated: boolean;
  onRequireAuth: () => void;
  onBook: (nanny: DisplayNanny) => void;
  onMessage: () => void;
}

export function NannyProfileModal({ nanny, onClose, reviews, reviewsLoading, isAuthenticated, onRequireAuth, onBook, onMessage }: NannyProfileModalProps) {
  return (
    <AnimatePresence>
      {nanny && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[70] bg-white overflow-y-auto"
        >
          <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10">
            <button
              onClick={onClose}
              className="mb-8 flex items-center text-slate-500 hover:text-purple-600 font-medium transition-colors bg-slate-50 hover:bg-purple-50 px-4 py-2 rounded-full w-fit"
            >
              <ChevronLeft className="w-5 h-5 mr-1" /> Orqaga qaytish
            </button>

            <div className="grid lg:grid-cols-5 gap-10">
              {/* Left Column: Video & Bio */}
              <div className="lg:col-span-3 space-y-8">
                {/* Video Interview Section */}
                <InterviewVideoPlayer
                  src={nanny.videoUrl}
                  poster={nanny.imageUrl}
                  title="30-soniyali Tanishuv"
                />

                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">O'zim haqimda</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {nanny.bio}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Ko'nikma va xizmatlar</h3>
                  <div className="flex flex-wrap gap-3">
                    {nanny.skills.map((skill, idx) => (
                      <span key={idx} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-xl text-sm font-medium border border-purple-100">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Service Area Map */}
                {nanny.coordinates && (
                  <div className="pt-8 border-t border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Xizmat ko'rsatish hududi</h3>
                    <p className="text-slate-600 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-purple-600" />
                      {nanny.locationName || 'Asosiy xizmat hududi'}
                    </p>
                    <div className="h-64 w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm relative z-0">
                      <MapContainer
                        center={nanny.coordinates}
                        zoom={12}
                        scrollWheelZoom={false}
                        style={{ height: '100%', width: '100%' }}
                      >
                        <MapResizer />
                        <TileLayer
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Circle
                          center={nanny.coordinates}
                          radius={4000}
                          pathOptions={{ fillColor: '#9333ea', color: '#7e22ce', fillOpacity: 0.2 }}
                        />
                      </MapContainer>
                    </div>
                  </div>
                )}

                {/* Reviews Section */}
                <div className="pt-8 border-t border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">
                    Ota-onalar sharhlari
                    {reviews.length > 0 && (
                      <span className="ml-2 text-sm font-normal text-slate-500">({reviews.length} ta)</span>
                    )}
                  </h3>
                  {reviewsLoading ? (
                    <div className="space-y-4">
                      {[1, 2].map(i => (
                        <div key={i} className="bg-slate-50 rounded-2xl p-6 animate-pulse">
                          <div className="flex justify-between mb-3">
                            <div className="h-4 bg-slate-200 rounded w-32" />
                            <div className="h-4 bg-slate-200 rounded w-20" />
                          </div>
                          <div className="h-3 bg-slate-100 rounded w-full mb-2" />
                          <div className="h-3 bg-slate-100 rounded w-3/4" />
                        </div>
                      ))}
                    </div>
                  ) : reviews.length > 0 ? (
                    <div className="space-y-6">
                      {reviews.map((review: Review) => (
                        <div key={review.id} className="bg-slate-50 rounded-2xl p-6">
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-700 text-sm">
                                {review.author.name.charAt(0)}
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900 text-sm">{review.author.name}</h4>
                                <p className="text-xs text-slate-500">
                                  {new Date(review.created_at).toLocaleDateString('uz-UZ')}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                              ))}
                              {[...Array(5 - review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-slate-300" />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-700 leading-relaxed">{review.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : nanny.reviewsList && nanny.reviewsList.length > 0 ? (
                    // Mock reviews for demo nannies
                    <div className="space-y-6">
                      {nanny.reviewsList.map((review, idx) => (
                        <div key={idx} className="bg-slate-50 rounded-2xl p-6">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-bold text-slate-900">{review.author}</h4>
                              <p className="text-xs text-slate-500">{review.date}</p>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-700">{review.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-400">
                      <Star className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">Hali sharhlar yo'q</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Profile Info & Action */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm sticky top-8">
                  <div className="flex items-center gap-5 mb-6">
                    <img src={nanny.imageUrl} alt={nanny.name} className="w-24 h-24 rounded-full object-cover border-4 border-purple-50" />
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <h2 className="text-2xl font-bold text-slate-900">{nanny.name}</h2>
                        {nanny.isPro && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full text-xs font-bold text-white">
                            <Crown className="w-3 h-3" /> Pro
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-amber-500 font-medium mt-1">
                        <Star className="w-5 h-5 fill-amber-500" />
                        <span className="text-lg">{nanny.rating}</span>
                        <span className="text-slate-400 text-sm font-normal underline cursor-pointer">({nanny.reviews} sharh)</span>
                      </div>
                    </div>
                  </div>

                  {/* Badges Section */}
                  <div className="mb-6">
                    <p className="text-sm text-slate-500 mb-2 font-medium">Ota-onalar e'tirofi</p>
                    <div className="flex flex-col gap-2">
                      {nanny.badges.map((badge, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 px-4 py-3 rounded-xl">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                              {badge.icon === 'heart' && <Heart className="w-4 h-4 text-rose-500" />}
                              {badge.icon === 'palette' && <Palette className="w-4 h-4 text-indigo-500" />}
                              {badge.icon === 'sparkles' && <Sparkles className="w-4 h-4 text-amber-500" />}
                              {!['heart', 'palette', 'sparkles'].includes(badge.icon) && <Award className="w-4 h-4 text-amber-500" />}
                            </div>
                            <span className="text-sm font-bold text-amber-900">{badge.label}</span>
                          </div>
                          <div className="bg-white px-2.5 py-1 rounded-lg text-xs font-bold text-amber-600 shadow-sm border border-amber-100">
                            {badge.count}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="bg-slate-50 p-4 rounded-2xl">
                      <p className="text-sm text-slate-500 mb-1">Tajriba</p>
                      <p className="font-bold text-slate-900 text-lg">{nanny.experience}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl">
                      <p className="text-sm text-slate-500 mb-1">Yosh</p>
                      <p className="font-bold text-slate-900 text-lg">{nanny.age} yosh</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl col-span-2 flex justify-between items-center">
                      <div>
                        <p className="text-sm text-slate-500 mb-1">Xizmat narxi</p>
                        <p className="font-bold text-slate-900 text-xl">{nanny.hourlyRate}<span className="text-sm text-slate-500 font-normal">/soat</span></p>
                      </div>
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (!isAuthenticated) { onRequireAuth(); return; }
                      onBook(nanny);
                    }}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-xl text-lg font-bold transition-colors shadow-lg shadow-purple-200 mb-3 flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    Sinov uchrashuvini belgilash
                  </button>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <button
                      onClick={() => {
                        if (!isAuthenticated) { onRequireAuth(); return; }
                        onClose();
                        onMessage();
                      }}
                      className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 py-3 rounded-xl font-bold transition-colors"
                    >
                      Suhbatga chorlash
                    </button>
                    <button
                      onClick={() => {
                        if (!isAuthenticated) { onRequireAuth(); return; }
                        onClose();
                        onMessage();
                      }}
                      className="w-full bg-white border-2 border-slate-200 hover:border-purple-200 hover:bg-purple-50 text-slate-700 py-3 rounded-xl font-bold transition-colors"
                    >
                      Xabar yozish
                    </button>
                  </div>

                  <div className="mt-6 flex items-start gap-3 text-sm text-slate-500 bg-blue-50/50 p-4 rounded-xl">
                    <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0" />
                    <p>Ushbu nomzodning shaxsi, pasporti va sudlanmaganlik holati <b>Parvona</b> platformasi tomonidan to'liq tekshirilgan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
