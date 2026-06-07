/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Play, Pause, Download, Heart, Clock, MessageSquare, Trash2, Globe } from "lucide-react";
import { Song, Genre } from "../types";
import { GENRES } from "../data";

interface SongCardProps {
  key?: any;
  song: Song;
  isPlaying: boolean;
  isCurrent: boolean;
  onPlayToggle: (song: Song) => any;
  onDownload: (song: Song, e: any) => any;
  onLike: (songId: string, e: any) => any;
  onSelectSongDetails: (song: Song) => any;
  onDelete?: (songId: string, e: any) => any;
  hasLiked: boolean;
  lang: "en" | "ch";
}

export default function SongCard({
  song,
  isPlaying,
  isCurrent,
  onPlayToggle,
  onDownload,
  onLike,
  onSelectSongDetails,
  onDelete,
  hasLiked,
  lang
}: SongCardProps): any {
  // Find genre color accents
  const genreInfo: Genre | undefined = GENRES.find((g) => g.id === song.genre);
  const colorGradient = genreInfo?.color || "from-amber-500 to-red-600";
  const genreName = lang === "ch" ? genreInfo?.nameCh : genreInfo?.nameEn;

  // Format simple duration (m:ss)
  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-[#13131a] rounded-xl overflow-hidden border border-white/5 hover:border-white/10 shadow-lg"
      id={`song-card-${song.id}`}
    >
      {/* Cover Art Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-black/40">
        <img
          src={song.coverUrl}
          alt={`${song.title} Cover`}
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
          id={`song-img-${song.id}`}
        />
        
        {/* Play State Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
          <button
            onClick={() => onPlayToggle(song)}
            className={`p-3.5 rounded-full ${isCurrent ? 'bg-amber-500 text-black' : 'bg-white text-black hover:scale-105'} cursor-pointer shadow-md transition-all duration-200`}
            title={isPlaying && isCurrent ? "Pause" : "Play"}
            id={`btn-play-overlay-${song.id}`}
          >
            {isCurrent && isPlaying ? (
              <Pause className="w-6 h-6 fill-black" strokeWidth={2} />
            ) : (
              <Play className="w-6 h-6 fill-black translate-x-0.5" strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Current Playing Equalizer Overlay corner */}
        {isCurrent && (
          <div className="absolute top-3 left-3 bg-black/75 px-2 py-1 rounded-md border border-amber-500/30 flex items-center gap-1.5 animate-pulse">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-[10px] font-medium text-amber-400 font-mono tracking-wider uppercase">
              {isPlaying ? "ON AIR" : "PAUSED"}
            </span>
          </div>
        )}

        {/* User Added Floating Indicator */}
        {song.isUserAdded && (
          <div className="absolute top-3 right-3 bg-emerald-500/85 text-[10px] text-white px-2 py-0.5 rounded font-mono font-semibold tracking-wider flex items-center gap-1 shadow">
            <Globe className="w-3 h-3" />
            <span>LOCAL</span>
          </div>
        )}
        
        {/* Absolute Genre Floating Pill */}
        <div className="absolute bottom-3 left-3">
          <span className={`text-[10px] bg-gradient-to-r ${colorGradient} text-white px-2.5 py-0.5 rounded-full font-medium tracking-wide shadow`}>
            {genreName}
          </span>
        </div>
      </div>

      {/* Song Info Body */}
      <div className="p-4 flex flex-col justify-between h-[155px]">
        <div>
          {/* Title & Duration */}
          <div className="flex justify-between items-start gap-1">
            <h3 className="font-heading font-semibold text-white group-hover:text-amber-400 transition-colors line-clamp-1 text-base leading-tight">
              {song.title}
            </h3>
            <span className="text-[11px] font-mono text-white/40 flex items-center gap-0.5 shrink-0 mt-0.5">
              <Clock className="w-3 h-3" />
              {formatDuration(song.duration)}
            </span>
          </div>
          
          {/* Artist Name & Uploader */}
          <p className="text-white/60 text-xs mt-1 font-medium font-sans truncate">
            {song.artist}
          </p>
          <p className="text-white/30 text-[10px] uppercase font-mono tracking-widest mt-0.5 truncate">
            Uploader: {song.uploadedBy}
          </p>
        </div>

        {/* Stats and Action Bar */}
        <div className="mt-2 border-t border-white/5 pt-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Downloads count panel */}
            <span className="text-[10px] font-mono text-white/50 flex items-center gap-1 group-hover:text-amber-500/90 transition-colors">
              <Download className="w-3.5 h-3.5" />
              {song.downloadsCount}
            </span>

            {/* Space size marker */}
            {song.fileSize && (
              <span className="hidden sm:inline text-[9px] font-mono text-white/30 border border-white/10 px-1 rounded">
                {song.fileSize}
              </span>
            )}

            {/* Comment trigger shortcut */}
            <button
              onClick={() => onSelectSongDetails(song)}
              className="text-[10px] font-mono text-white/50 flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
              title="Lyrics & Comments"
              id={`btn-comments-trigger-${song.id}`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-1.5">
            {/* Delete button for user's own songs */}
            {song.isUserAdded && onDelete && (
              <button
                onClick={(e) => onDelete(song.id, e)}
                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all cursor-pointer border border-red-500/20"
                title="Delete track"
                id={`btn-delete-${song.id}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Like Toggle */}
            <button
              onClick={(e) => onLike(song.id, e)}
              className={`p-1.5 rounded transition-all cursor-pointer flex items-center justify-center border ${
                hasLiked
                  ? "bg-rose-500/20 border-rose-500/40 text-rose-500"
                  : "bg-white/5 border-white/10 text-white/60 hover:text-rose-500 hover:bg-rose-500/10"
              }`}
              id={`btn-like-${song.id}`}
            >
              <Heart className={`w-3.5 h-3.5 ${hasLiked ? "fill-rose-500" : ""}`} />
            </button>

            {/* Direct Music Download */}
            <button
              onClick={(e) => onDownload(song, e)}
              className="p-1.5 rounded bg-amber-500 text-black font-semibold hover:bg-amber-400 cursor-pointer shadow flex items-center justify-center transition-transform hover:scale-105"
              title="Download Song (Tsititsani)"
              id={`btn-download-${song.id}`}
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
