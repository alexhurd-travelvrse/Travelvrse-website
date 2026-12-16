import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const DEV_PROXY_ENDPOINTS = new Set(['data/hotels', 'data/hotel', 'hotels/rates', 'data/places']);
const DEV_SANDBOX_KEY = 'sand_71a1ef1d-0412-402f-9585-2e1d190eebb7';
const DEV_PROXY_CACHE_TTL_MS = 5 * 60 * 1000;
const devProxyCache = new Map();

function mountNuiteeMiddleware(middlewares) {
  middlewares.use('/api/nuitee', async (req, res, next) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      const endpoint = String(reqUrl.searchParams.get('endpoint') || '').replace(/^\/+/, '');
      if (!DEV_PROXY_ENDPOINTS.has(endpoint)) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Not proxied in local dev' }));
        return;
      }

      const upstreamUrl = new URL(`https://api.liteapi.travel/v3.0/${endpoint}`);
      if (req.method !== 'POST') {
        reqUrl.searchParams.forEach((val, key) => {
          if (key !== 'endpoint' && val !== undefined) {
            upstreamUrl.searchParams.set(key, val);
          }
        });
      }

      let rawBody;
      if (req.method === 'POST') {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        rawBody = Buffer.concat(chunks).toString('utf8');
      }

      const cacheKey = `${req.method || 'GET'}:${endpoint}:${upstreamUrl.search}:${rawBody || ''}`;
      const cached = devProxyCache.get(cacheKey);
      if (cached && Date.now() < cached.expiresAt) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('x-nuitee-mode', 'sandbox-dev-proxy');
        res.end(cached.text);
        return;
      }

      const apiKey = process.env.VITE_LITEAPI_KEY || process.env.NUITEE_API_KEY || DEV_SANDBOX_KEY;
      const retryDelaysMs = [900, 1500];
      let upstreamRes;
      for (let attempt = 0; attempt <= retryDelaysMs.length; attempt++) {
        upstreamRes = await fetch(upstreamUrl.toString(), {
          method: req.method || 'GET',
          headers: {
            'X-API-Key': apiKey,
            accept: 'application/json',
            ...(req.method === 'POST' ? { 'content-type': 'application/json' } : {})
          },
          ...(req.method === 'POST' && rawBody ? { body: rawBody } : {})
        });
        if (upstreamRes.status !== 429 || attempt === retryDelaysMs.length) break;
        await new Promise((r) => setTimeout(r, retryDelaysMs[attempt]));
      }

      const text = await upstreamRes.text();
      if (upstreamRes.status === 200 && text) {
        devProxyCache.set(cacheKey, { text, expiresAt: Date.now() + DEV_PROXY_CACHE_TTL_MS });
      }
      res.statusCode = upstreamRes.status;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('x-nuitee-mode', 'sandbox-dev-proxy');
      res.end(text);
    } catch (err) {
      if (res.headersSent) return next(err);
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: err?.message || 'Local Nuitée proxy failed' }));
    }
  });
}

function nuiteeDevProxyPlugin() {
  return {
    name: 'nuitee-local-dev-proxy',
    configureServer(server) {
      mountNuiteeMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      mountNuiteeMiddleware(server.middlewares);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), nuiteeDevProxyPlugin()],
  resolve: {
    alias: {
      react: 'react',
      'react-dom': 'react-dom',
    },
  },
  server: {
    port: 5174,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port: 5174,
    host: true,
    allowedHosts: true,
  },
})
