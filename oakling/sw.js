/*
 * Minimal offline shell.
 *
 * All study data lives in IndexedDB, so the only thing the service worker has
 * to guarantee is that the app *loads* without a network. It uses:
 *
 *   - network-first for navigations, so a deployed update is picked up
 *     immediately and the cache is only a fallback;
 *   - stale-while-revalidate for build assets, which are content-hashed and
 *     therefore safe to serve from cache while refreshing in the background.
 *
 * Deliberately hand-written rather than generated: it is short enough to read,
 * and a wrong caching strategy in a study app means stale cards forever.
 */

// v6: every page that takes an id became one static page reading it from the
// query string (`src/lib/routes.ts`), so the whole app is now the shell below,
// and /privacy and /support joined it. Bumping the version is what clears a
// cache an older worker filled with the previous pages.
// v7: the stories, the sound bank and the practice screens joined the shell.
// v8: the verb tables and their practice.
// v9: three tabs. /path, /decks, /browse and /stats only point elsewhere now, and a redirect
// cannot be served from a cache to a navigation, so they are not in the shell.
const VERSION = "v9";

// The folder the app is served from: "" on the website, "/Portfolio/oakling" in a copy built with
// OAKLING_BASE_PATH. The scope says so, because the worker lies at the app's root in both.
const BASE = new URL(self.registration.scope).pathname.replace(/\/$/, "");

// In such a copy every page is a folder with an index.html, so its address ends in a slash. Asked for
// without one, the host redirects, and a redirect cannot answer a navigation from a cache.
const pageAddress = (pathname) =>
  BASE !== "" && !/(\/|\.\w+)$/.test(pathname) ? `${pathname}/` : pathname;

// A link inside the app fetches the next page's content, not its HTML. On the website a fetch that
// fails becomes an ordinary navigation, which the cache answers. An exported page has that content
// in a file beside it, and offline Next would navigate to the file itself, so the copy keeps those too.
const isPageContent = (pathname) => BASE !== "" && pathname.endsWith("/index.txt");

// Written into that copy by scripts/build-native.mjs: every file of the build.
const BUILD_FILES = ["/_next/static/-f5CEH0LgFCGY8cipMvRJ/_buildManifest.js","/_next/static/-f5CEH0LgFCGY8cipMvRJ/_ssgManifest.js","/_next/static/chunks/1076.fc77595992edbbb2.js","/_next/static/chunks/1222.7b37c431743094b0.js","/_next/static/chunks/1255-28dec50502c0b828.js","/_next/static/chunks/1431.0618a5add78b0a4c.js","/_next/static/chunks/1519.e09817302b996011.js","/_next/static/chunks/1622.26dd61d1037eaa0a.js","/_next/static/chunks/1646.9123ee47220ed70b.js","/_next/static/chunks/1658.071fba98da3e7568.js","/_next/static/chunks/1679.ccc3c2bf6f5d437e.js","/_next/static/chunks/1841-6dacc49d1043a1bd.js","/_next/static/chunks/1846-afc9a86c9bac4ef6.js","/_next/static/chunks/1858.a801df04f400fa31.js","/_next/static/chunks/1869.39e691bf527941f5.js","/_next/static/chunks/2036.740dc5150678eefe.js","/_next/static/chunks/2107.b34ee286b81cb6f3.js","/_next/static/chunks/2164.e453775b279622ed.js","/_next/static/chunks/2282.d2c17022653264b6.js","/_next/static/chunks/2284.01c711fe227d3f37.js","/_next/static/chunks/2335.6eb39abf3f92c896.js","/_next/static/chunks/2407.c606dbefed712b60.js","/_next/static/chunks/2456.7bf275c7da196228.js","/_next/static/chunks/2532.900632f8c8a72234.js","/_next/static/chunks/2599-9f72fa4426aa74ee.js","/_next/static/chunks/2619-3c9e02e22d10480a.js","/_next/static/chunks/2739.67d2622c50180a4d.js","/_next/static/chunks/2775.6d2f8cae65f0097a.js","/_next/static/chunks/2929.e9a3a7e2cfa6c44d.js","/_next/static/chunks/2986.27a9dbfda96ff86d.js","/_next/static/chunks/3084.cb52c64008677b89.js","/_next/static/chunks/32.74abcb3155ba079b.js","/_next/static/chunks/3289.10da7022e7bb88b8.js","/_next/static/chunks/3482.f8c0aa06b5a13307.js","/_next/static/chunks/3586-a3d9e9debeb25d38.js","/_next/static/chunks/3589.3e8d0b358dac540a.js","/_next/static/chunks/3612.d04cad4f882cb487.js","/_next/static/chunks/3736.1ae85446897d479c.js","/_next/static/chunks/3763.e9db474d87192c3d.js","/_next/static/chunks/4042-7f2e97fff9558681.js","/_next/static/chunks/4271.40e03b52fbd5e057.js","/_next/static/chunks/4441.2d6e0b36e987f404.js","/_next/static/chunks/4622.72046c46a2b72d64.js","/_next/static/chunks/4869.722869c3973745d6.js","/_next/static/chunks/4940.098ed2c6c3ce4f8b.js","/_next/static/chunks/4968.a6600f8d32e219c0.js","/_next/static/chunks/4bd1b696-f785427dddbba9fb.js","/_next/static/chunks/5099.d1e0576f7016a297.js","/_next/static/chunks/5139.c5e46d26064a85db.js","/_next/static/chunks/5337.1832d8c2739227e8.js","/_next/static/chunks/5908.76d48b729b688568.js","/_next/static/chunks/6300-5dba8c67df60e479.js","/_next/static/chunks/6306.26f0334307838cdc.js","/_next/static/chunks/6389.d49ee14a64389b17.js","/_next/static/chunks/6546-266ca137dcb22463.js","/_next/static/chunks/6754.8680cbc571b7f210.js","/_next/static/chunks/6789.350b3a7b89a42550.js","/_next/static/chunks/6818.f53884bede5ea9ed.js","/_next/static/chunks/6823.120451ab023031dd.js","/_next/static/chunks/7066.6d1ed6e232726aa4.js","/_next/static/chunks/7188.e731ecc32cfa054a.js","/_next/static/chunks/7446.ca6699bb7287ea9a.js","/_next/static/chunks/7557.bbc12cbdaa136cc1.js","/_next/static/chunks/7671.0d4d6fefbdc89ac6.js","/_next/static/chunks/7711-5e1ba87d59f883f7.js","/_next/static/chunks/7824.2690f90cf7af3030.js","/_next/static/chunks/7855.5b30a3c3f1a6ba17.js","/_next/static/chunks/7984.adb551d5cdf1cd08.js","/_next/static/chunks/809.caacd3e718292b15.js","/_next/static/chunks/8141.b1efdccf445e16e1.js","/_next/static/chunks/8531.2ee9accbbd6a7424.js","/_next/static/chunks/8703.50030f918bec551b.js","/_next/static/chunks/8841-26deba093af43ca0.js","/_next/static/chunks/9038.b3c4813bcc323cf6.js","/_next/static/chunks/9127.809f09b74ccd58fd.js","/_next/static/chunks/9165.e2ab6c9afd76c7d9.js","/_next/static/chunks/9517-ea5c4ecc015f1a9d.js","/_next/static/chunks/9523.477bcf4fcfa8990b.js","/_next/static/chunks/9553.9abf3684f2dd86e3.js","/_next/static/chunks/9569-e6f06841d990b855.js","/_next/static/chunks/9622-5b6fabf80c8e8631.js","/_next/static/chunks/9631.ee75f93b575687c7.js","/_next/static/chunks/9698.abfc84c46be65d51.js","/_next/static/chunks/9874.7307929705aef0d3.js","/_next/static/chunks/9948.2f7a799456b049fb.js","/_next/static/chunks/9958.21e8c4a510029bf3.js","/_next/static/chunks/9975-b9f294d2440b1702.js","/_next/static/chunks/9992-9422318347f258c4.js","/_next/static/chunks/app/_not-found/page-9ed7540499b6f5ea.js","/_next/static/chunks/app/about/page-dcc8e389689abb0b.js","/_next/static/chunks/app/browse/page-9ed7540499b6f5ea.js","/_next/static/chunks/app/decks/deck/page-cef977d0c60bba51.js","/_next/static/chunks/app/decks/page-9ed7540499b6f5ea.js","/_next/static/chunks/app/error-d649b4a7b907d260.js","/_next/static/chunks/app/garden/page-2a61055b5e62d57d.js","/_next/static/chunks/app/global-error-c9379faee845effd.js","/_next/static/chunks/app/layout-991d8606ccf875c1.js","/_next/static/chunks/app/not-found-b7c22dd65422153f.js","/_next/static/chunks/app/page-3d9ca23a51ba45d4.js","/_next/static/chunks/app/path/page-9ed7540499b6f5ea.js","/_next/static/chunks/app/path/unit/page-e7456f0a2abdf00f.js","/_next/static/chunks/app/privacy/page-39fe1042eb4f0f2e.js","/_next/static/chunks/app/robots.txt/route-9ed7540499b6f5ea.js","/_next/static/chunks/app/settings/page-a047196a2d509adb.js","/_next/static/chunks/app/sitemap.xml/route-9ed7540499b6f5ea.js","/_next/static/chunks/app/sounds/page-26b5b5a2ac741c17.js","/_next/static/chunks/app/stats/page-9ed7540499b6f5ea.js","/_next/static/chunks/app/stories/page-a2e46d84db715f99.js","/_next/static/chunks/app/study/lesson/page-26d03b8e411818b7.js","/_next/static/chunks/app/study/mistakes/page-49e32ab59b8945be.js","/_next/static/chunks/app/study/page-6405511998549ee5.js","/_next/static/chunks/app/study/sound/page-3a946e1ae0aa5f4f.js","/_next/static/chunks/app/study/story/page-d5f6608ebb82ee63.js","/_next/static/chunks/app/study/test/page-e03dcc6bfe614408.js","/_next/static/chunks/app/study/verbs/page-cc89598ed265c03f.js","/_next/static/chunks/app/support/page-39fe1042eb4f0f2e.js","/_next/static/chunks/app/verbs/page-8731cff8082dd06d.js","/_next/static/chunks/app/words/page-076c256558fe7b84.js","/_next/static/chunks/framework-67e87833b9140bb8.js","/_next/static/chunks/main-00ea4618304a2770.js","/_next/static/chunks/main-app-3cd6b43b66382288.js","/_next/static/chunks/pages/_app-131c90850aef965b.js","/_next/static/chunks/pages/_error-e4ba546eb376bdf4.js","/_next/static/chunks/polyfills-42372ed130431b0a.js","/_next/static/chunks/webpack-5877449b7a86fd05.js","/_next/static/css/6d78f014f0acb897.css","/_next/static/css/c093ebffb631494e.css","/_next/static/media/636a5ac981f94f8b-s.p.woff2","/_next/static/media/6fe53d21e6e7ebd8-s.woff2","/_next/static/media/8ebc6e9dde468c4a-s.woff2","/_next/static/media/96752eb8fc5ffd9f-s.p.woff2","/_next/static/media/9e7b0a821b9dfcb4-s.p.woff2","/_next/static/media/e9b8dd5255ac6de5-s.p.woff2","/_next/static/media/f423b4b5dda06131-s.woff2"];

const SHELL_CACHE = `ll-shell-${VERSION}`;
const ASSET_CACHE = `ll-assets-${VERSION}`;

// Every page the app has. Pages that show one deck, lesson or unit are listed
// once: the id is in the query string, and `networkFirst` keeps and serves one
// copy per path.
const SHELL_URLS = [
  "/",
  "/study",
  "/study/lesson",
  "/study/test",
  "/study/story",
  "/study/sound",
  "/study/mistakes",
  "/study/verbs",
  "/stories",
  "/sounds",
  "/verbs",
  "/path/unit",
  "/garden",
  "/words",
  "/decks/deck",
  "/settings",
  "/about",
  "/privacy",
  "/support",
  "/icon.svg",
  "/icon-192.png",
  "/apple-touch-icon.png",
  "/manifest.webmanifest",
];

function shellAddresses() {
  const addresses = SHELL_URLS.map((url) => pageAddress(BASE + url));
  if (BASE === "") return addresses;
  return [...addresses, ...addresses.filter((url) => url.endsWith("/")).map((url) => `${url}index.txt`)];
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    // One bad URL must not fail the whole install.
    Promise.all([
      caches
        .open(SHELL_CACHE)
        .then((cache) => Promise.allSettled(shellAddresses().map((url) => cache.add(url)))),
      caches
        .open(ASSET_CACHE)
        .then((cache) => Promise.allSettled(BUILD_FILES.map((url) => cache.add(BASE + url)))),
    ]),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("ll-") && key !== SHELL_CACHE && key !== ASSET_CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" || isPageContent(url.pathname)) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (url.pathname.startsWith(`${BASE}/_next/static/`) || /\.(css|js|svg|png|woff2?)$/.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});

async function networkFirst(request) {
  const cache = await caches.open(SHELL_CACHE);
  // Every page is static and reads its id from the query string on the client,
  // so `/study?deck=a` and `/study?deck=b` are the same document. Keeping one
  // copy per path, not per address, stops the cache growing with every deck
  // opened, and lets any address be answered offline.
  const url = new URL(request.url);
  const key = url.origin + pageAddress(url.pathname);
  try {
    const response = await fetch(request);
    // Only a real page is worth keeping. A 500 served mid-deploy would otherwise
    // become the app's offline face until the next good load, and Safari refuses
    // to serve a redirected response for a navigation at all.
    if (response.ok && !response.redirected) {
      cache.put(key, response.clone()).catch(() => {
        // Quota exceeded: the page still loads, it just is not kept.
      });
    }
    return response;
  } catch {
    // Offline: serve the cached page, or the app root as a last resort.
    const root = request.mode === "navigate" ? await cache.match(`${BASE}/`) : undefined;
    return (await cache.match(key)) ?? root ?? Response.error();
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);

  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone()).catch(() => {});
      return response;
    })
    // Offline with nothing cached: an explicit network error, rather than
    // resolving `respondWith` to undefined, which browsers report as a crash.
    .catch(() => cached ?? Response.error());

  return cached ?? network;
}
