export const MAX_IMAGE_BYTES = 50 * 1024 * 1024; // 50 MB
export const MAX_AUDIO_BYTES = 20 * 1024 * 1024; // 20 MB

const DB_NAME = 'invitation-atelier-media-v1';
const STORE_NAME = 'blobs';
const IDB_PREFIX = 'idb://';

const ALLOWED_IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|gif|avif|bmp|svg)$/i;
const ALLOWED_AUDIO_EXTENSIONS = /\.(mp3|wav|m4a|aac|ogg|oga|webm|flac)$/i;

const objectUrlCache = new Map<string, string>();
let dbPromise: Promise<IDBDatabase> | null = null;

function openMediaDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error('Failed to open media storage.'));
    };
  });
  return dbPromise;
}

export function isIdbMediaRef(ref?: string | null): ref is string {
  return typeof ref === 'string' && ref.startsWith(IDB_PREFIX);
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateImageFile(file: File): string | null {
  const isImageType =
    file.type.startsWith('image/') || ALLOWED_IMAGE_EXTENSIONS.test(file.name);
  if (!isImageType) {
    return 'Please select a valid image file (PNG, JPG, WebP, GIF, or AVIF).';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `Image is ${formatFileSize(file.size)}. Maximum allowed image size is 50 MB.`;
  }
  return null;
}

export function validateAudioFile(file: File): string | null {
  const isAudioType =
    file.type.startsWith('audio/') || ALLOWED_AUDIO_EXTENSIONS.test(file.name);
  if (!isAudioType) {
    return 'Please select a valid audio file (MP3, WAV, M4A, AAC, OGG, or FLAC).';
  }
  if (file.size > MAX_AUDIO_BYTES) {
    return `Audio is ${formatFileSize(file.size)}. Maximum allowed audio size is 20 MB.`;
  }
  return null;
}

export interface StoredMediaResult {
  mediaRef: string;
  objectUrl: string;
  fileName: string;
  fileSize: number;
}

/**
 * Persists a raw user-uploaded File/Blob in IndexedDB (supporting up to 50 MB images
 * and 20 MB audio without hitting localStorage's ~5 MB limit) and returns an instant
 * in-memory blob URL for zero-lag previewing.
 */
export async function saveMediaFile(file: File): Promise<StoredMediaResult> {
  const id = `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  const mediaRef = `${IDB_PREFIX}${id}`;
  const objectUrl = URL.createObjectURL(file);
  objectUrlCache.set(mediaRef, objectUrl);

  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(file, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to store file.'));
    });
  } catch {
    // Even in restricted private browsing where IndexedDB fails,
    // keep the in-memory objectUrl active for the current session.
  }

  return {
    mediaRef,
    objectUrl,
    fileName: file.name,
    fileSize: file.size,
  };
}

export function getCachedMediaUrl(ref?: string | null): string | undefined {
  if (!ref) return undefined;
  if (!isIdbMediaRef(ref)) return ref;
  return objectUrlCache.get(ref);
}

export async function resolveMediaUrl(
  ref?: string | null,
): Promise<string | undefined> {
  if (!ref) return undefined;
  if (!isIdbMediaRef(ref)) return ref;
  const cached = objectUrlCache.get(ref);
  if (cached) return cached;

  const id = ref.slice(IDB_PREFIX.length);
  try {
    const db = await openMediaDb();
    const blob = await new Promise<Blob | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result as Blob | undefined);
      req.onerror = () => reject(req.error);
    });
    if (!blob) return undefined;
    const url = URL.createObjectURL(blob);
    objectUrlCache.set(ref, url);
    return url;
  } catch {
    return undefined;
  }
}

export async function deleteMediaRef(ref?: string | null): Promise<void> {
  if (!isIdbMediaRef(ref)) return;
  const cached = objectUrlCache.get(ref);
  if (cached) {
    URL.revokeObjectURL(cached);
    objectUrlCache.delete(ref);
  }
  const id = ref.slice(IDB_PREFIX.length);
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage cleanup errors
  }
}
