/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  duration: number; // in seconds
  coverUrl: string;
  audioUrl: string; // CDN link or Blob URL
  uploadedBy: string;
  uploadedAt: string;
  downloadsCount: number;
  playsCount: number;
  likesCount: number;
  lyrics?: string;
  isUserAdded?: boolean;
  fileSize?: string;
}

export interface Comment {
  id: string;
  songId: string;
  username: string;
  text: string;
  timestamp: string;
}

export interface Genre {
  id: string;
  nameEn: string;
  nameCh: string; // Chichewa name
  description: string;
  color: string; // Tailwind color class
}

export interface LanguagePack {
  brand: string;
  slogan: string;
  searchPlaceholder: string;
  allSongs: string;
  trending: string;
  genres: string;
  uploadSongs: string;
  download: string;
  stream: string;
  uploadTitle: string;
  addTrack: string;
  songTitle: string;
  artistName: string;
  durationSec: string;
  genreLabel: string;
  coverImage: string;
  audioFile: string;
  uploadBtn: string;
  dragDropText: string;
  successUpload: string;
  chichewa: string;
  english: string;
  nowPlaying: string;
  lyrics: string;
  comments: string;
  writeComment: string;
  postComment: string;
  noComments: string;
  popularHits: string;
  statistics: string;
}
