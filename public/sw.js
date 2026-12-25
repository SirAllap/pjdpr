// Installable, and still there without a connection.
//   pages            network first, the last copy when offline
//   /assets/*        cache first: the name changes with the content
//   other files      the copy at once, refreshed behind it
//   video and PDF    left to the browser, which asks for them in pieces
const CACHE = 'serallap-v3';
const MAX = 120;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
	event.waitUntil(
		(async () => {
			for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name);
			await self.clients.claim();
		})(),
	);
});

const keep = async (request, response) => {
	if (response.status !== 200) return;
	const cache = await caches.open(CACHE);
	await cache.put(request, response);
	const keys = await cache.keys();
	for (const old of keys.slice(0, Math.max(0, keys.length - MAX))) await cache.delete(old);
};

const refresh = async (event, request) => {
	const response = await fetch(request);
	event.waitUntil(keep(request, response.clone()));
	return response;
};

self.addEventListener('fetch', event => {
	const { request } = event;
	const url = new URL(request.url);
	if (request.method !== 'GET' || url.origin !== self.location.origin) return;
	if (request.headers.has('range') || /\.(mp4|pdf)$/.test(url.pathname)) return;

	if (request.mode === 'navigate') {
		if (url.pathname !== '/') return;
		event.respondWith(refresh(event, '/').catch(async () => (await caches.match('/')) || Response.error()));
		return;
	}

	event.respondWith(
		(async () => {
			const cached = await caches.match(request);
			if (!cached) return refresh(event, request);
			if (!url.pathname.startsWith('/assets/')) event.waitUntil(refresh(event, request).catch(() => {}));
			return cached;
		})(),
	);
});
