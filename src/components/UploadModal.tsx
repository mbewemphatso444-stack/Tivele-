/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { X, Upload, Music, Image as ImageIcon, CheckCircle, Flame, AlertCircle } from "lucide-react";
import { Genre, Song, LanguagePack } from "../types";
import { GENRES } from "../data";

interface UploadModalProps {
  onClose: () => void;
  onUploadSuccess: (songData: {
    title: string;
    artist: string;
    genre: string;
    duration: number;
    coverUrl: string;
    lyrics: string;
    fileBlob: Blob;
    fileSize: string;
  }) => void;
  langPack: LanguagePack;
}

export default function UploadModal({ onClose, onUploadSuccess, langPack }: UploadModalProps) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("afro-pop");
  const [duration, setDuration] = useState<number>(180);
  const [coverUrl, setCoverUrl] = useState("");
  const [lyrics, setLyrics] = useState("");
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form submit handles
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  // Validate file types and auto-calculate audio duration
  const validateAndSetFile = (file: File) => {
    if (!file.type.startsWith("audio/")) {
      setError("Moni! File must be a valid audio file (e.g. mp3/wav)");
      setSelectedFile(null);
      return;
    }
    setError(null);
    setSelectedFile(file);

    // Auto calculate actual duration of the tracks loaded securely
    try {
      const audioUrl = URL.createObjectURL(file);
      const audioObj = new Audio(audioUrl);
      audioObj.addEventListener("loadedmetadata", () => {
        if (audioObj.duration && !isNaN(audioObj.duration)) {
          setDuration(Math.round(audioObj.duration));
        }
        URL.revokeObjectURL(audioUrl);
      });
    } catch (e) {
      console.warn("Failed to read audio length, utilizing standard fallback duration", e);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim() || !selectedFile) {
      setError("Zovuta! Please fill in the Title, Artist, and attach an Audio file.");
      return;
    }

    setIsUploading(true);
    setError(null);

    // Simulate progress bars beautifully
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Format local file size
        const sizeInMB = (selectedFile.size / (1024 * 1024)).toFixed(1);
        const formattedSize = `${sizeInMB} MB`;

        // Generate custom fallback music background illustrations if coverUrl is empty
        let finalCover = coverUrl.trim();
        if (!finalCover) {
          const seeds = ["urban", "guitar", "rhythms", "percussion", "concert", "singer"];
          const randomSeed = seeds[Math.floor(Math.random() * seeds.length)];
          finalCover = `https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=450&q=80&sig=${Math.floor(Math.random() * 1000)}`;
        }

        onUploadSuccess({
          title: title.trim(),
          artist: artist.trim(),
          genre,
          duration,
          coverUrl: finalCover,
          lyrics: lyrics.trim(),
          fileBlob: selectedFile,
          fileSize: formattedSize,
        });
        setIsUploading(false);
      }
      setUploadProgress(currentProgress);
    }, 150);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto"
      id="upload-modal-container"
    >
      <div 
        className="relative bg-[#101014] border border-white/10 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar banner */}
        <div className="bg-gradient-to-r from-[#0d231a] to-[#121216] border-b border-emerald-500/10 p-5 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Upload className="w-5 h-5 animate-bounce" />
            </span>
            <div>
              <h2 className="font-heading font-bold text-white text-lg tracking-tight">
                {langPack.uploadTitle}
              </h2>
              <p className="text-white/40 text-xs">
                {langPack.addTrack}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/5 text-white/50 hover:text-white transition-colors cursor-pointer"
            id="btn-close-upload"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isUploading ? (
          /* Upload progress screen */
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full border-4 border-white/5 flex items-center justify-center relative">
                <Music className="w-10 h-10 text-amber-500 animate-pulse" />
                <div 
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-500 animate-spin"
                  style={{ animationDuration: "1s" }}
                />
              </div>
              <span className="absolute -bottom-2 -right-2 bg-emerald-500 text-black font-semibold text-xs rounded-full px-2 py-0.5 border-2 border-black">
                {uploadProgress}%
              </span>
            </div>
            <h3 className="font-heading font-semibold text-white text-lg">
              Uploading & Broadcasting Track
            </h3>
            <p className="text-white/40 text-xs max-w-sm mt-1.5">
              Encoding audio frequencies, seeding download links, and preparing lyric sync on Tivele Music core...
            </p>
            <div className="w-full max-w-xs bg-white/5 rounded-full h-1.5 mt-6 overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full transition-all duration-150"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        ) : (
          /* Interactive Input Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {error && (
              <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/20 p-3.5 rounded-xl text-red-400 text-xs" id="upload-error-banner">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Direct Drag & Drop Area */}
            <div>
              <label className="block text-white/70 text-xs font-semibold uppercase tracking-wider mb-2 font-mono">
                {langPack.audioFile} <span className="text-amber-500">*</span>
              </label>
              
              <div
                className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                  selectedFile
                    ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-400"
                    : dragActive
                    ? "border-amber-500 bg-amber-500/5 text-amber-400"
                    : "border-white/10 hover:border-white/20 bg-black/20 text-white/50"
                }`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                id="drop-zone-audio"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="music-file-picker"
                />

                {selectedFile ? (
                  <>
                    <CheckCircle className="w-10 h-10 text-emerald-500 mb-3.5" />
                    <p className="font-semibold text-white text-sm truncate max-w-md">
                      {selectedFile.name}
                    </p>
                    <p className="text-[11px] text-white/40 mt-1 font-mono">
                      Size: {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Auto-detected Length: {duration}s
                    </p>
                  </>
                ) : (
                  <>
                    <Upload className="w-10 h-10 mb-3 text-white/30" />
                    <p className="text-sm font-semibold text-white/70">
                      {langPack.dragDropText}
                    </p>
                    <p className="text-[11px] text-white/30 mt-1">
                      Supports high quality .mp3, .wav, .m4a or .ogg up to 25MB
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Main Metadata Rows */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/75 text-xs font-semibold uppercase tracking-wider mb-2 font-mono">
                  {langPack.songTitle} <span className="text-amber-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Mphamvu ya Chikondi"
                  className="w-full bg-white/[0.04] border border-white/10 focus:border-amber-500 focus:bg-white/[0.08] hover:border-white/20 p-3 rounded-lg text-white text-sm outline-none transition-all placeholder:text-white/20"
                  id="input-song-title"
                />
              </div>

              <div>
                <label className="block text-white/75 text-xs font-semibold uppercase tracking-wider mb-2 font-mono">
                  {langPack.artistName} <span className="text-amber-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  placeholder="e.g. Skeffa Chimoto"
                  className="w-full bg-white/[0.04] border border-white/10 focus:border-amber-500 focus:bg-white/[0.08] hover:border-white/20 p-3 rounded-lg text-white text-sm outline-none transition-all placeholder:text-white/20"
                  id="input-song-artist"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/75 text-xs font-semibold uppercase tracking-wider mb-2 font-mono">
                  {langPack.genreLabel}
                </label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full bg-[#16161c] border border-white/10 focus:border-amber-500 p-3 rounded-lg text-white text-sm outline-none transition-all cursor-pointer"
                  id="select-song-genre"
                >
                  {GENRES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {langPack.chichewa === "Chichewa (CH)" ? g.nameEn : g.nameCh}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-white/75 text-[11px] font-semibold uppercase tracking-wider mb-2 font-mono">
                  {langPack.coverImage}
                </label>
                <div className="relative">
                  <ImageIcon className="absolute left-3 top-3 w-4 h-4 text-white/30" />
                  <input
                    type="url"
                    value={coverUrl}
                    onChange={(e) => setCoverUrl(e.target.value)}
                    placeholder="https://example.com/cover.jpg"
                    className="w-full bg-white/[0.04] border border-white/10 focus:border-amber-500 p-3 pl-10 rounded-lg text-white text-sm outline-none transition-all placeholder:text-white/20"
                    id="input-song-cover"
                  />
                </div>
              </div>
            </div>

            {/* Lyrics Field */}
            <div>
              <label className="block text-white/75 text-xs font-semibold uppercase tracking-wider mb-2 font-mono">
                {langPack.lyrics} (Chichewa / English)
              </label>
              <textarea
                value={lyrics}
                onChange={(e) => setLyrics(e.target.value)}
                placeholder="Paste song lines, chorus, translation guides or guitar chords..."
                rows={4}
                className="w-full bg-white/[0.04] border border-white/10 focus:border-amber-500 p-3 rounded-lg text-white text-sm outline-none transition-all resize-none placeholder:text-white/20 font-sans"
                id="input-song-lyrics"
              />
            </div>

            {/* Action buttons */}
            <div className="border-t border-white/5 pt-4 flex gap-3 justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg border border-white/10 text-white/80 hover:bg-white/5 transition-colors text-xs font-semibold cursor-pointer"
                id="btn-cancel-upload"
              >
                Close
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-emerald-500 text-black font-bold hover:bg-emerald-400 transition-colors shadow-md text-xs cursor-pointer flex items-center gap-2"
                id="btn-submit-upload"
              >
                <Flame className="w-4 h-4 fill-black" />
                <span>{langPack.uploadBtn}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
