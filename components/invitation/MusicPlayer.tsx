"use client";

import { useState } from "react";
import { Volume2, VolumeX, Music } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={toggleMusic}
        className={`p-3.5 rounded-full shadow-2xl backdrop-blur-md border transition-all flex items-center gap-2 ${
          isPlaying
            ? "bg-amber-500 text-zinc-950 border-amber-300 ring-4 ring-amber-500/30 scale-110"
            : "bg-zinc-900/90 text-amber-400 border-amber-500/30 hover:scale-105"
        }`}
        title={isPlaying ? "Mute Background Music" : "Play Wedding Atmosphere Melody"}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-5 h-5 animate-pulse" />
            <span className="text-xs font-semibold pr-1 hidden sm:inline">Playing Wedding Waltz</span>
          </>
        ) : (
          <>
            <Music className="w-5 h-5" />
            <span className="text-xs font-semibold pr-1 hidden sm:inline">Play Ambient Music</span>
          </>
        )}
      </button>
    </div>
  );
}
