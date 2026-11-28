import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';
import { romanticAudio } from '../utils/romanticAudio';

interface AudioControlProps {
  hasStarted: boolean;
  onStartClick: () => void;
  inline?: boolean;
}

export const AudioControl: React.FC<AudioControlProps> = ({ hasStarted, onStartClick, inline = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  useEffect(() => {
    setIsPlaying(romanticAudio.getIsPlaying());
    setIsMuted(romanticAudio.getIsMuted());
  }, []);

  const handlePlayPause = () => {
    if (!hasStarted) {
      onStartClick();
      romanticAudio.start();
      setIsPlaying(true);
      return;
    }

    if (isPlaying) {
      romanticAudio.stop();
      setIsPlaying(false);
    } else {
      romanticAudio.start();
      setIsPlaying(true);
    }
  };

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const muted = romanticAudio.toggleMute();
    setIsMuted(muted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    romanticAudio.setVolume(val);
    if (isMuted && val > 0) {
      romanticAudio.toggleMute();
      setIsMuted(false);
    }
  };

  return (
    <div
      className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[#762E43] bg-white/60 border border-[#C6A58A]/35 shadow-sm backdrop-blur-md ${
        inline ? '' : 'fixed top-16 right-4 z-40'
      }`}
      onMouseEnter={() => setShowVolumeSlider(true)}
      onMouseLeave={() => setShowVolumeSlider(false)}
    >
      <button
        onClick={handlePlayPause}
        aria-label={isPlaying ? 'Pause romantic piano music' : 'Play romantic piano music'}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#762E43]/10 text-[#762E43] hover:bg-[#762E43]/20 transition-all active:scale-95"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current ml-0.5" />}
      </button>

      <div className="hidden sm:flex items-center gap-1 text-[11px] font-serif-romantic italic text-[#762E43]">
        <Music className={`h-3 w-3 ${isPlaying ? 'animate-bounce' : 'opacity-60'}`} />
        <span className="whitespace-nowrap">Piano</span>
      </div>

      {isPlaying && (
        <div className="flex items-end gap-0.5 h-2.5 px-0.5" aria-hidden="true">
          <span className="w-0.5 bg-[#762E43] h-full animate-[pulse_0.8s_ease-in-out_infinite] rounded-full" />
          <span className="w-0.5 bg-[#C6A58A] h-2/3 animate-[pulse_0.6s_ease-in-out_infinite] rounded-full" />
          <span className="w-0.5 bg-[#762E43] h-4/5 animate-[pulse_1.0s_ease-in-out_infinite] rounded-full" />
        </div>
      )}

      <button
        onClick={handleMuteToggle}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-[#762E43]/10 transition-colors"
      >
        {isMuted ? <VolumeX className="h-3.5 w-3.5 text-[#762E43]/60" /> : <Volume2 className="h-3.5 w-3.5 text-[#762E43]" />}
      </button>

      {showVolumeSlider && (
        <div className="hidden lg:flex items-center pl-1 pr-1 animate-fadeIn">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Volume level"
            className="w-14 h-1 accent-[#762E43] bg-[#E8D5C4] rounded-lg cursor-pointer"
          />
        </div>
      )}
    </div>
  );
};
