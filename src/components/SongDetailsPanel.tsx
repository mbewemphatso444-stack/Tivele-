/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MessageSquare, Heart, Music, Send, Check, Bookmark, Calendar, X } from "lucide-react";
import { Song, Comment, LanguagePack } from "../types";
import { getCommentsForSong, saveComment } from "../lib/indexedDB";

interface SongDetailsPanelProps {
  song: Song | null;
  onClose: () => void;
  hasLiked: boolean;
  onLikeToggle: (songId: string, e: React.MouseEvent) => void;
  langPack: LanguagePack;
  lang: "en" | "ch";
}

const QUICK_COMMENTS = [
  "Nyimbo yabwino kwambiri lero! 🔥",
  "Tivele nyimbo iyi mwachimwemwe! Zikomo.",
  "Chimalawi chimasangalatsa mtima kwambiri.",
  "Capital sound! Pure fire hits from Lilongwe! 🇲🇼",
  "This is a classic gospel worship track, be blessed!"
];

export default function SongDetailsPanel({
  song,
  onClose,
  hasLiked,
  onLikeToggle,
  langPack,
  lang
}: SongDetailsPanelProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [username, setUsername] = useState("");
  const [submittedStatus, setSubmittedStatus] = useState(false);

  // Load comments securely when the selected song changes
  useEffect(() => {
    if (song) {
      loadComments();
      setNewComment("");
      setSubmittedStatus(false);
    }
  }, [song]);

  const loadComments = async () => {
    if (!song) return;
    try {
      const data = await getCommentsForSong(song.id);
      setComments(data);
    } catch (err) {
      console.warn("Failed to retrieve comments:", err);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!song || !newComment.trim()) return;

    const chosenUser = username.trim() || (lang === "ch" ? "Mamve m'mudzi" : "Anonymous Listener");
    const commentRecord: Comment = {
      id: `comm-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      songId: song.id,
      username: chosenUser,
      text: newComment.trim(),
      timestamp: new Date().toISOString()
    };

    try {
      await saveComment(commentRecord);
      setNewComment("");
      setSubmittedStatus(true);
      setTimeout(() => setSubmittedStatus(false), 2000);
      loadComments(); // reload list
    } catch (err) {
      console.error("Failed to post comment", err);
    }
  };

  const handleQuickComment = (phrase: string) => {
    setNewComment((prev) => (prev ? `${prev} ${phrase}` : phrase));
  };

  const formatRelativeTime = (isoString: string) => {
    const past = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - past.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return lang === "ch" ? "panyadi panopa" : "Just now";
    if (diffMins < 60) return lang === "ch" ? "mphindi " + diffMins + " zapitazo" : `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return lang === "ch" ? "maola " + diffHours + " apitazo" : `${diffHours}h ago`;
    
    return past.toLocaleDateString();
  };

  if (!song) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center text-white/30 border border-white/5 bg-[#101014]/40 rounded-2xl">
        <Music className="w-12 h-12 mb-3 opacity-30 text-amber-500 animate-pulse" />
        <p className="text-sm font-semibold">Choose a track to explore</p>
        <p className="text-xs mt-1">Select a song details button from the list below to review synchronized lyrics, translation notes, and listener conversations.</p>
      </div>
    );
  }

  return (
    <div 
      className="bg-[#111116] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full"
      id={`details-panel-${song.id}`}
    >
      {/* Title & Banner Info */}
      <div className="p-5 border-b border-white/10 bg-gradient-to-r from-[#0d231a] via-[#101015] to-[#111116] flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md overflow-hidden bg-neutral-900 border border-white/5 shrink-0">
            <img 
              src={song.coverUrl} 
              alt={song.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="text-white font-bold text-sm leading-tight uppercase font-heading tracking-tight sm:max-w-[200px] truncate">
              {song.title}
            </h3>
            <p className="text-white/60 text-xs truncate sm:max-w-[200px]">
              by {song.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Like directly from pane */}
          <button
            onClick={(e) => onLikeToggle(song.id, e)}
            className={`p-2 rounded-full cursor-pointer transition-colors ${
              hasLiked ? "text-rose-500 bg-rose-500/10 border border-rose-500/20" : "text-white/40 hover:text-white hover:bg-white/5"
            }`}
            id="panel-inline-like"
          >
            <Heart className={`w-4 h-4 ${hasLiked ? "fill-rose-500" : ""}`} />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-colors cursor-pointer"
            id="panel-btn-close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main double column content area (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin">
        
        {/* Lyrics Segment */}
        <div>
          <h4 className="text-white text-xs font-semibold uppercase tracking-widest font-mono text-amber-400 mb-3 flex items-center gap-2">
            <Bookmark className="w-3.5 h-3.5" />
            <span>{langPack.lyrics}</span>
          </h4>
          <div className="bg-black/40 rounded-xl p-4 border border-white/5 max-h-[300px] overflow-y-auto">
            {song.lyrics ? (
              <pre className="text-white/80 text-xs font-sans whitespace-pre-wrap leading-relaxed space-y-1 font-medium select-text">
                {song.lyrics}
              </pre>
            ) : (
              <p className="text-white/30 text-xs italic">
                {lang === "ch" 
                  ? "Sitipezeka mawu enieni a nyimboyi pano. Mutha kukweza ndikuphatikiza mawu mutafuna!"
                  : "No lyric manuscript provided for this track yet. Feel free to copy yours into an uploaded file!"}
              </p>
            )}
          </div>
        </div>

        {/* Comment Reviews Feed */}
        <div className="border-t border-white/5 pt-5">
          <h4 className="text-white text-xs font-semibold uppercase tracking-widest font-mono text-emerald-400 mb-3 flex items-center gap-2">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{langPack.comments} ({comments.length})</span>
          </h4>

          {/* New comment input area */}
          <form onSubmit={handleSubmitComment} className="space-y-2.5 mb-5 bg-black/20 p-3 rounded-xl border border-white/5">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={lang === "ch" ? "Dzina lanu (optional)" : "Uploader / Your handle (optional)"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-1/3 bg-white/5 hover:border-white/15 focus:border-amber-500/40 p-2 rounded text-[11px] text-white outline-none focus:bg-white/10"
                id="comment-input-nickname"
              />
              <span className="text-[10px] text-white/30 flex items-center font-mono">
                {lang === "ch" ? "@mvetsera" : "@listener"}
              </span>
            </div>

            <div className="relative">
              <textarea
                required
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder={langPack.writeComment}
                rows={2}
                className="w-full bg-white/5 border border-white/10 focus:border-amber-500 p-2.5 rounded-lg text-xs text-white outline-none resize-none placeholder:text-white/20"
                id="comment-input-textarea"
              />
              <button
                type="submit"
                className="absolute right-2.5 bottom-2.5 p-1.5 rounded-md bg-amber-500 hover:bg-amber-400 text-black cursor-pointer transition-transform hover:scale-105"
                title={langPack.postComment}
                id="comment-submit-btn"
              >
                {submittedStatus ? <Check className="w-3.5 h-3.5 stroke-black" /> : <Send className="w-3.5 h-3.5 stroke-black fill-current" />}
              </button>
            </div>

            {/* Quick-comment interactive chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_COMMENTS.map((chip, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => handleQuickComment(chip)}
                  className="bg-white/5 hover:bg-white/10 text-[10px] text-white/60 hover:text-white px-2 py-1 rounded transition-colors cursor-pointer"
                >
                  {chip.substring(0, 15)}...
                </button>
              ))}
            </div>
          </form>

          {/* List existing comments */}
          <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
            {comments.length > 0 ? (
              comments.map((comment) => (
                <div 
                  key={comment.id} 
                  className="p-3 bg-[#16161c] rounded-lg border border-white/5 flex flex-col gap-1 transition-all hover:bg-[#1c1c24]"
                >
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="font-semibold text-amber-500">
                      {comment.username}
                    </span>
                    <span className="text-white/30 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatRelativeTime(comment.timestamp)}
                    </span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed font-sans mt-0.5">
                    {comment.text}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-white/30 text-xs italic text-center py-6">
                {langPack.noComments}
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
