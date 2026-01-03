
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Loader2 } from 'lucide-react';

interface VideoPlayerProps {
  url: string;
  onEnded: () => void;
  title: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, onEnded, title }) => {
  const [isReady, setIsReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Next.js Hydration safety
  useEffect(() => {
    setIsReady(true);
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) videoRef.current.pause();
      else videoRef.current.play();
      setPlaying(!playing);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
    }
  };

  if (!isReady) return <div className="aspect-video bg-black flex items-center justify-center"><Loader2 className="animate-spin text-white" /></div>;

  return (
    <div className="group relative aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl">
      <video 
        ref={videoRef}
        src={url}
        className="w-full h-full object-cover"
        onEnded={onEnded}
        onTimeUpdate={handleTimeUpdate}
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {/* Custom Overlay Controls */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-white">
            <button onClick={togglePlay}>
              {playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
            </button>
            <div className="flex-1">
              <p className="text-xs font-bold opacity-70 uppercase tracking-widest">{title}</p>
              <div className="w-full h-1 bg-white/20 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <button><Maximize size={20} /></button>
          </div>
        </div>
      </div>

      {!playing && (
        <button 
          onClick={togglePlay}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/40 hover:scale-110 transition-transform"
        >
          <Play size={32} fill="currentColor" className="ml-1" />
        </button>
      )}
    </div>
  );
};

export default VideoPlayer;
