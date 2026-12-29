/* Keeps the pages of selux-labs.github.io on the phone, so the installed app also opens without internet. With internet, the newest page always comes first. */
const KEEP = "selux-labs-1";
const CORE = ["./", "site.js", "app.js", "site.webmanifest", "icon.svg", "icons/icon-192.png", "pictures/m-hero.webp"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(KEEP).then((c) => c.addAll(CORE.map((x) => new Request(x, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k !== KEEP).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const put = async (ask, got) => { if (got && got.ok && got.type === "basic") (await caches.open(KEEP)).put(ask, got.clone()); return got; };
const late = (ms) => new Promise((_, no) => setTimeout(() => no(new Error("late")), ms));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url), here = url.pathname.slice(new URL(self.registration.scope).pathname.length);
  // people's own download page, the helper's address and big files are always asked fresh
  if (e.request.method !== "GET" || url.origin !== location.origin || url.search || here.startsWith("get/") || /\.(json|pdf|apk|html|xml)$/.test(here)) return;
  const still = /^(pictures|icons|fonts)\//.test(here); // these hardly ever change
  e.respondWith((async () => {
    const kept = await caches.match(e.request, { ignoreVary: true }), fresh = fetch(e.request).then((got) => put(e.request, got));
    if (still && kept) { e.waitUntil(fresh.catch(() => {})); return kept; }
    if (!kept) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    try { return await Promise.race([fresh, late(5000)]); } catch { return kept; } // no internet, or very slow
  })());
});
