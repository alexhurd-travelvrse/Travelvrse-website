export const SPZ_CACHE_NAME = 'travelvrse-vibe-walk-spz-v1';

const inFlightPreloads = new Set();

/**
 * Warm a Stylized 3D .spz asset into the browser CacheStorage on hover or idle
 * without pulling Three.js or SparkJS into the caller's bundle.
 */
export async function preloadSplatAsset(splatUrl) {
  if (!splatUrl || typeof window === 'undefined') return;
  if (inFlightPreloads.has(splatUrl)) return;
  inFlightPreloads.add(splatUrl);

  try {
    if ('caches' in window) {
      const diskCache = await window.caches.open(SPZ_CACHE_NAME);
      const existing = await diskCache.match(splatUrl);
      if (existing && existing.ok) return;

      const response = await fetch(splatUrl, {
        mode: 'cors',
        credentials: 'omit'
      });
      if (!response.ok) return;
      const bytes = await response.arrayBuffer();
      if (bytes && bytes.byteLength > 0) {
        await diskCache.put(
          splatUrl,
          new Response(bytes, {
            headers: {
              'Content-Type': 'application/octet-stream',
              'Cache-Control': 'public, max-age=31536000'
            }
          })
        );
      }
    }
  } catch {
    // Silent best-effort warmup
  } finally {
    inFlightPreloads.delete(splatUrl);
  }
}
