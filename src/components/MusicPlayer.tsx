import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: 'SECTOR_01_NOISE', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'CORRUPT_DATA_STREAM', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'VOID_RESONANCE', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full border-2 border-[#00FFFF] bg-black p-4 relative font-mono">
      <div className="absolute top-0 right-0 bg-[#00FFFF] text-black px-2 py-1 text-xs font-bold">
        AUDIO_SUBSYS
      </div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={playNext}
        onTimeUpdate={handleTimeUpdate}
      />

      <div className="mt-4 mb-6 border-b-2 border-[#FF00FF] pb-4">
        <h3 className="text-[#FF00FF] text-xl font-bold glitch" data-text={currentTrack.title}>
          {currentTrack.title}
        </h3>
        <p className="text-[#00FFFF] text-sm mt-1">&gt; STATUS: {isPlaying ? 'STREAMING' : 'IDLE'}</p>
      </div>

      <div className="flex flex-col space-y-4 mb-6">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#00FFFF]">&gt; VOL_LVL</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-32 h-2 bg-black border border-[#FF00FF] appearance-none cursor-pointer accent-[#00FFFF]"
          />
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#00FFFF]">&gt; BUFFER</span>
          <div
            className="w-32 h-2 bg-black border border-[#00FFFF] cursor-pointer relative"
            onClick={handleProgressClick}
          >
            <div
              className="absolute top-0 left-0 h-full bg-[#FF00FF]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button 
          onClick={playPrev} 
          className="border-2 border-[#00FFFF] text-[#00FFFF] py-2 hover:bg-[#00FFFF] hover:text-black transition-colors cursor-pointer font-bold"
        >
          [ &lt;&lt; ]
        </button>
        <button
          onClick={togglePlay}
          className="border-2 border-[#FF00FF] text-[#FF00FF] py-2 hover:bg-[#FF00FF] hover:text-black transition-colors cursor-pointer font-bold"
        >
          {isPlaying ? '[ || ]' : '[ &gt; ]'}
        </button>
        <button 
          onClick={playNext} 
          className="border-2 border-[#00FFFF] text-[#00FFFF] py-2 hover:bg-[#00FFFF] hover:text-black transition-colors cursor-pointer font-bold"
        >
          [ &gt;&gt; ]
        </button>
      </div>
    </div>
  );
}
