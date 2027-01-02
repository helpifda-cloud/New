/**
 * Lightweight IndexedDB video blob storage so uploaded MP4/MOV/WEBM files
 * survive reloads without hitting localStorage quota limits.
 */
const DB_NAME = 'couture_dor_media_db';
const STORE_NAME = 'videos';
const DB_VERSION = 1;

function openMediaDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      resolve(null);
      return;
    }
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveVideoBlob(key: string, blob: Blob): Promise<boolean> {
  const db = await openMediaDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function getVideoBlob(key: string): Promise<Blob | null> {
  const db = await openMediaDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => {
        resolve(req.result instanceof Blob ? req.result : null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function deleteVideoBlob(key: string): Promise<void> {
  const db = await openMediaDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function formatVideoDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '00:15';
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Extracts duration string and a vertical poster frame from a local video file.
 */
export function extractVideoMeta(
  file: File,
): Promise<{ duration: string; thumbnail: string; objectUrl: string }> {
  const objectUrl = URL.createObjectURL(file);
  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    video.src = objectUrl;

    let settled = false;
    const finish = (durationSec: number, thumb = '') => {
      if (settled) return;
      settled = true;
      resolve({
        duration: formatVideoDuration(durationSec),
        thumbnail: thumb || '/assets/extracted/video-1.jpg',
        objectUrl,
      });
    };

    const timer = window.setTimeout(() => finish(0), 2500);

    video.onloadedmetadata = () => {
      const dur = video.duration || 0;
      try {
        video.currentTime = Math.min(0.4, dur > 0 ? dur / 4 : 0);
      } catch {
        window.clearTimeout(timer);
        finish(dur);
      }
    };

    video.onseeked = () => {
      window.clearTimeout(timer);
      try {
        const w = 360;
        const h = 640;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx && video.videoWidth && video.videoHeight) {
          const vw = video.videoWidth;
          const vh = video.videoHeight;
          const srcRatio = vw / vh;
          const dstRatio = w / h;
          let sx = 0;
          let sy = 0;
          let sw = vw;
          let sh = vh;
          if (srcRatio > dstRatio) {
            sw = vh * dstRatio;
            sx = (vw - sw) / 2;
          } else {
            sh = vw / dstRatio;
            sy = (vh - sh) / 2;
          }
          ctx.drawImage(video, sx, sy, sw, sh, 0, 0, w, h);
          const thumb = canvas.toDataURL('image/jpeg', 0.72);
          finish(video.duration || 0, thumb);
          return;
        }
      } catch {
        // Fallback to default thumbnail
      }
      finish(video.duration || 0);
    };

    video.onerror = () => {
      window.clearTimeout(timer);
      finish(0);
    };
  });
}
