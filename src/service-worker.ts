/// <reference lib="webworker" />
import pkg from '../package.json' with { type: 'json' };
const cacheName = 'v'+pkg.version;
const cacheIndex = './index.html';

const addCache = () => caches.open(cacheName)
    .then(cache => cache.add(cacheIndex).then(async () => {
        const indexResponse = await cache.match(cacheIndex);
        const indexText = await indexResponse?.text();
        if (!indexText) {
            throw new Error('index cache failed');
        }
        //(?:src\="|href\=")(?<url>.*?\.js|.*?\.css)
        // `js` and `css` are separate groups in case they need to be unique in the future.
        const resourceMatches = [...indexText.matchAll(/(?:src\=")(?<js>.*?\.js)|(?:href\=")(?<css>.*?\.css)/gm)];
        const resources = resourceMatches.map(x=>x.groups?.['js'] ?? x.groups?.['css']).filter(x => typeof x === 'string');
        return cache.addAll(resources);
    }));

self.addEventListener('install', event => {
    event.waitUntil(addCache);
});

const fetchResponse = async (event) => {
    const keys = await caches.keys();
    Promise.allSettled(keys.map(k => k !== cacheName && caches.delete(k)));
    if (!keys.includes(cacheName))
        await addCache();
    const response = await caches.match(event.request, {cacheName});
    if (response)
        return response;
    return fetch(event.request, {cache: 'no-cache'});
}

self.addEventListener('fetch', (event) => {
    event.respondWith(fetchResponse(event));
});

self.addEventListener('message', async (event) => {
    if (event.data.type !== 'SKIP_WAITING')
        return;
    //@ts-ignore
    return self.skipWaiting();
});