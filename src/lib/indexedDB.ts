/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Song, Comment } from "../types";

const DB_NAME = "TiveleMusicDB";
const DB_VERSION = 1;
const SONGS_STORE = "songs";
const COMMENTS_STORE = "comments";
const FILES_STORE = "files"; // Store raw audio files (Blob)

export function initDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      reject(new Error("Failed to open TiveleMusic database."));
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      if (!db.objectStoreNames.contains(SONGS_STORE)) {
        db.createObjectStore(SONGS_STORE, { keyPath: "id" });
      }
      
      if (!db.objectStoreNames.contains(COMMENTS_STORE)) {
        db.createObjectStore(COMMENTS_STORE, { keyPath: "id" });
      }

      if (!db.objectStoreNames.contains(FILES_STORE)) {
        db.createObjectStore(FILES_STORE); // key elements will be song ID
      }
    };
  });
}

// Save a song's metadata to IndexedDB
export async function saveSongMetadata(song: Song): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(SONGS_STORE, "readwrite");
    const store = transaction.objectStore(transaction.objectStoreNames[0]);
    const request = store.put(song);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(new Error("Failed to save song metadata."));
  });
}

// Store actual audio file / Blob in IndexedDB
export async function saveAudioFile(id: string, fileBlob: Blob): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(FILES_STORE, "readwrite");
    const store = transaction.objectStore(FILES_STORE);
    const request = store.put(fileBlob, id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(new Error("Failed to save audio file bytes."));
  });
}

// Retrieve audio file / Blob from IndexedDB
export async function getAudioFile(id: string): Promise<Blob | null> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(FILES_STORE, "readonly");
    const store = transaction.objectStore(FILES_STORE);
    const request = store.get(id);

    request.onsuccess = (event) => {
      resolve((event.target as IDBRequest).result || null);
    };
    request.onerror = () => reject(new Error("Failed to load audio file."));
  });
}

// Retrieve custom uploaded songs from IndexedDB
export async function getSavedSongs(): Promise<Song[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(SONGS_STORE, "readonly");
    const store = transaction.objectStore(SONGS_STORE);
    const request = store.getAll();

    request.onsuccess = (event) => {
      resolve((event.target as IDBRequest).result || []);
    };
    request.onerror = () => reject(new Error("Failed to fetch saved songs."));
  });
}

// Delete custom song
export async function deleteSong(id: string): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([SONGS_STORE, FILES_STORE], "readwrite");
    transaction.objectStore(SONGS_STORE).delete(id);
    transaction.objectStore(FILES_STORE).delete(id);

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(new Error("Failed to delete song."));
  });
}

// Add a comment to IndexedDB
export async function saveComment(comment: Comment): Promise<void> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(COMMENTS_STORE, "readwrite");
    const store = transaction.objectStore(COMMENTS_STORE);
    const request = store.put(comment);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(new Error("Failed to add comment."));
  });
}

// Get all comments for a song from IndexedDB
export async function getCommentsForSong(songId: string): Promise<Comment[]> {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(COMMENTS_STORE, "readonly");
    const store = transaction.objectStore(COMMENTS_STORE);
    const request = store.getAll();

    request.onsuccess = (event) => {
      const allComments = (event.target as IDBRequest).result as Comment[] || [];
      const filtered = allComments.filter((c) => c.songId === songId);
      // Sort newest first
      resolve(filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    };
    request.onerror = () => reject(new Error("Failed to fetch comments."));
  });
}
