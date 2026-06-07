/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, RotateCcw, Shuffle, Download, Heart, List, AlertCircle } from "lucide-react";
import { Song, LanguagePack } from "../types";
import LocalVisualizer from "./LocalVisualizer";

interface AudioPlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlayPauseToggle: () => void;
  onNext: () => void;
  onPrev: () => void;
  onDownload: (song: Song, e: React.MouseEvent) => void;
  onLikeToggle: (songId: string, e: React.MouseEvent) => void;
  hasLikedCurrent: boolean;
  langPack: LanguagePack;
  audioUrlOverride?: string | null; // For user uploaded custom songs blobs
  onTrackFinished: () => void;
}

export default function AudioPlayer({
  currentSong,
  isPlaying,
  onPlayPauseToggle,
  onNext,
  onPrev,
  onDownload,
  onLikeToggle,
  hasLikedCurrent,
  langPack,
  audioUrlOverride,
  onTrackFinished
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [totalDuration, setTotalDuration] = useState<number>(0);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  // Synchronize audio element state when selected song changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentSong) {
      setAudioError(null);
      
      // Determine actual source URL - either custom Blob or preloaded CDN link
      const sourceUrl = audioUrlOverride || currentSong.audioUrl;
      audio.src = sourceUrl;
      audio.load();

      if (isPlaying) {
        audio.play().catch((err) => {
          console.warn("Autoplay block or loading error:", err);
          setAudioError("Audio stream is loading or CORS restricted. Please click Play.");
        });
      }
    } else {
      audio.pause();
    }
  }, [currentSong, audioUrlOverride]);

  // Handle play/pause states
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn("Failed to trigger play:", err);
        setAudioError("CORS/Stream link unreachable. Click stream link or try offline playback.");
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Adjust volume
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setTotalDuration(audioRef.current.duration || currentSong?.duration || 180);
    }
  };

  const handleProgressSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = parseFloat(e.target.value);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleEnded = () => {
    if (isLooping) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    } else {
      onTrackFinished();
    }
  };

  const handleAudioError = () => {
    console.error("Audio execution error occurred.");
    setAudioError("Network stream is temporarily down. Preseeded downloads still work!");
  };

  // Human readable audio timings
  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  if (!currentSong) return null;

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-[#0c0c0f]/95 border-t border-white/10 backdrop-blur-md p-4 pb-5 md:pb-4 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
      id="bottom-audio-player-panel"
    >
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onError={handleAudioError}
        id="html5-audio-element"
      />

      {/* Grid container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* Left Col: Cover and Track titles */}
        <div className="md:col-span-3 flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10 shrink-0 bg-neutral-900">
            <img 
              src={currentSong.coverUrl} 
              alt={currentSong.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-white text-sm font-semibold truncate hover:text-amber-400 transition-colors">
              {currentSong.title}
            </h4>
            <p className="text-white/50 text-xs truncate">
              {currentSong.artist}
            </p>
          </div>
          
          <button 
            onClick={(e) => onLikeToggle(currentSong.id, e)}
            className={`p-1.5 rounded-full transition-colors cursor-pointer shrink-0 ${
              hasLikedCurrent ? 'text-rose-500 hover:bg-rose-500/10' : 'text-white/40 hover:text-white hover:bg-white/5'
            }`}
            id="player-like-btn"
          >
            <Heart className={`w-4 h-4 ${hasLikedCurrent ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Center Grid: Main Audio Controls, Timers, Progress */}
        <div className="md:col-span-6 flex flex-col items-center">
          
          {/* Controls button row */}
          <div className="flex items-center gap-5 mb-2">
            
            {/* Loop Toggle */}
            <button
              onClick={() => setIsLooping(!isLooping)}
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                isLooping ? 'text-amber-500 bg-amber-500/10' : 'text-white/40 hover:text-white'
              }`}
              title="Repeat Track"
              id="player-loop-btn"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Back track button */}
            <button
              onClick={onPrev}
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              title="Previous Track"
              id="player-prev-btn"
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>

            {/* Main Play/Pause Button */}
            <button
              onClick={onPlayPauseToggle}
              className="w-9 h-9 rounded-full bg-amber-500 hover:bg-amber-400 text-black flex items-center justify-center transition-transform hover:scale-105 cursor-pointer shadow-md"
              title={isPlaying ? "Pause" : "Play"}
              id="player-play-btn"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black translate-x-0.5" />}
            </button>

            {/* Forward skip button */}
            <button
              onClick={onNext}
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              title="Next Track"
              id="player-next-btn"
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>

            {/* Download Icon shortcut */}
            <button
              onClick={(e) => onDownload(currentSong, e)}
              className="p-1.5 rounded-full text-white/40 hover:text-amber-500 hover:bg-amber-500/10 transition-colors cursor-pointer"
              title={`${langPack.download} (${currentSong.fileSize})`}
              id="player-download-shortcut"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>

          {/* Time Scrubber Row */}
          <div className="w-full flex items-center gap-3">
            <span className="text-[10px] font-mono text-white/40 w-8 text-right">
              {formatTime(currentTime)}
            </span>
            
            <input
              type="range"
              min="0"
              max={totalDuration || 100}
              value={currentTime}
              onChange={handleProgressSeek}
              className="h-1 cursor-pointer w-full accent-amber-500 rounded bg-white/10 outline-none hover:accent-amber-400 transition-colors"
              id="player-scrubber-slider"
            />
            
            <span className="text-[10px] font-mono text-white/40 w-8">
              {formatTime(totalDuration)}
            </span>
          </div>

          {/* Fallback stream warning banners */}
          {audioError && (
            <div className="text-[10px] text-amber-500 flex items-center gap-1.5 mt-1 opacity-75">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{audioError}</span>
            </div>
          )}
        </div>

        {/* Right Col: Visualizer feeds and Volumes */}
        <div className="md:col-span-3 flex items-center gap-4 justify-between md:justify-end">
          
          {/* Mini Real-Time Visualizer inside the controls bar */}
          <div className="flex-1 max-w-[150px] hidden lg:block">
            <LocalVisualizer isPlaying={isPlaying} genre={currentSong.genre} />
          </div>

          {/* Volume Group */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 rounded-full text-white/50 hover:text-white transition-colors cursor-pointer"
              title={isMuted ? "Unmute" : "Mute"}
              id="player-mute-btn"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                setIsMuted(false);
              }}
              className="w-16 md:w-20 accent-white h-1 bg-white/10 rounded cursor-pointer outline-none"
              title="Volume control"
              id="player-volume-slider"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
