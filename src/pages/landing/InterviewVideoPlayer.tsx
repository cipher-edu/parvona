import { useState, useRef } from 'react';
import {
  Video,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Repeat,
  Settings,
  Maximize,
} from 'lucide-react';

export const InterviewVideoPlayer = ({ src, poster, title }: { src: string | null, poster: string, title?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [progress, setProgress] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTo = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = (seekTo / 100) * videoRef.current.duration;
      setProgress(seekTo);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setIsMuted(newVolume === 0);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMutedState = !isMuted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
      if (newMutedState) {
        setVolume(0);
      } else {
        setVolume(1);
        videoRef.current.volume = 1;
      }
    }
  };

  const toggleLoop = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.loop = !isLooping;
      setIsLooping(!isLooping);
    }
  };

  const changePlaybackRate = (rate: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
      setShowSettings(false);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const toggleFullScreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="relative group/player w-full aspect-video bg-slate-950 rounded-3xl overflow-hidden shadow-brand-lg border border-slate-200/20">
      {title && (
        <div className="absolute top-4 left-4 z-20 bg-slate-950/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 transition-opacity duration-300 group-hover/player:opacity-100 opacity-0">
          <Video className="w-4 h-4 text-brand-300" />
          {title}
        </div>
      )}

      <video
        ref={videoRef}
        src={src || undefined}
        poster={poster}
        className="w-full h-full object-cover cursor-pointer"
        onClick={togglePlay}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => !isLooping && setIsPlaying(false)}
        playsInline
      />

      {/* Play/Pause Overlay */}
      {!isPlaying && (
        <div
          className="absolute inset-0 flex items-center justify-center bg-slate-950/30 cursor-pointer z-10"
          onClick={togglePlay}
        >
          <div className="w-16 h-16 bg-brand-700/95 rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform shadow-brand-lg">
            <Play className="w-8 h-8 text-white ml-1" />
          </div>
        </div>
      )}

      {/* Controls Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent pt-12 pb-4 px-4 opacity-0 group-hover/player:opacity-100 focus-within:opacity-100 transition-opacity duration-300 z-20">

        {/* Progress Bar */}
        <div className="w-full relative group/progress cursor-pointer h-1.5 bg-white/30 rounded-full mb-4">
          <input
            type="range"
            min="0"
            max="100"
            aria-label="Video jarayoni"
            value={progress || 0}
            onChange={handleSeek}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div
            className="absolute top-0 left-0 h-full bg-brand-400 rounded-full pointer-events-none"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover/progress:opacity-100 transition-opacity pointer-events-none"
            style={{ left: `calc(${progress}% - 6px)` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <button onClick={togglePlay} aria-label={isPlaying ? 'Pauza' : 'Ijro etish'} className="hover:text-brand-300 transition-colors focus:outline-none">
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2 group/volume">
              <button onClick={toggleMute} aria-label={isMuted ? 'Ovozni yoqish' : "Ovozni o'chirish"} className="hover:text-brand-300 transition-colors focus:outline-none">
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                aria-label="Ovoz balandligi"
                value={volume}
                onChange={handleVolumeChange}
                className="w-0 group-hover/volume:w-20 focus-within:w-20 transition-all duration-300 opacity-0 group-hover/volume:opacity-100 focus-within:opacity-100 accent-brand-400 cursor-pointer"
              />
            </div>

            <span className="text-xs font-medium font-mono tracking-wider opacity-80">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center gap-4 relative">
            <button
              onClick={toggleLoop}
              aria-label="Takrorlash"
              className={`transition-colors focus:outline-none ${isLooping ? 'text-brand-300' : 'hover:text-brand-300 text-white/80'}`}
              title="Takrorlash (Loop)"
            >
              <Repeat className="w-5 h-5" />
            </button>

            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setShowSettings(!showSettings); }}
                aria-label="Tezlik sozlamalari"
                className="hover:text-brand-300 transition-colors focus:outline-none text-white/80"
                title="Tezlik sozlamalari"
              >
                <Settings className="w-5 h-5" />
              </button>

              {showSettings && (
                <div className="absolute bottom-full right-0 mb-4 bg-slate-900/95 backdrop-blur-md rounded-xl p-2 min-w-[120px] shadow-2xl border border-slate-700/50 z-30">
                  <div className="text-xs text-slate-400 mb-2 px-2 font-medium uppercase tracking-wider">Tezlik</div>
                  {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      onClick={(e) => changePlaybackRate(rate, e)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors focus:outline-none ${playbackRate === rate ? 'bg-brand-700 text-white font-medium' : 'hover:bg-slate-800 text-slate-300'}`}
                    >
                      {rate === 1 ? 'Normal' : `${rate}x`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={toggleFullScreen} aria-label="To'liq ekran" className="hover:text-brand-300 transition-colors focus:outline-none text-white/80">
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
