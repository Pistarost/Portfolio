/* The service worker: the app launches and works with no connection.
   Bump CACHE when you change the precached file list. */
const CACHE = "ascend-v9";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/badge-96.png",
  // the type, self-hosted so the first launch offline already looks like the app
  "./fonts/fonts.css",
  "./fonts/inter-500.woff2",
  "./fonts/inter-600.woff2",
  "./fonts/inter-700.woff2",
  "./fonts/inter-ext-500.woff2",
  "./fonts/inter-ext-600.woff2",
  "./fonts/inter-ext-700.woff2",
];

self.addEventListener("install", (e) => {
  // no skipWaiting: the page offers the update, so a tap is never interrupted
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)));
});

self.addEventListener("message", (e) => {
  if (e.data === "skipWaiting") self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("ascend-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Which navigations are the app itself. This exists because the site has a second page:
   the landing page at ./landing.html. The navigate handler below stores what it fetches as
   the offline copy of the app, and it used to store *any* page that came back 200 — so one
   visit to the landing page while the worker was installed would leave the installed app
   opening to a marketing page with no way back. Only the scope root and index.html qualify. */
const SHELL = new URL("./", self.location).pathname;
const isShell = (url) =>
  url.origin === self.location.origin &&
  (url.pathname === SHELL || url.pathname === SHELL + "index.html");

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Page loads: network first, so an updated index.html is picked up as soon
  // as there is a connection; cache is the offline fallback.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => {
          // Only a real copy of the app may become the offline fallback. A 404, a 500, a
          // captive-portal login page — or the landing page — stored here would be what
          // the app opens to offline.
          if (res.status === 200 && res.type === "basic" && isShell(url)) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  // Everything else of our own: cache first, fill on miss. Nothing is fetched from anywhere
  // else — the fonts live on this site too.
  if (url.origin === self.location.origin) {
    e.respondWith(
      caches.match(req).then((hit) =>
        hit ||
        fetch(req).then((res) => {
          // 200 only: a 206 partial cannot be stored
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => hit)
      )
    );
  }
});

/* A tapped reminder should land in the app that is already running, not open a
   second copy of it — an installed PWA that opens twice looks broken. */
/* ---- answers on the reminder ----
   With questions on, the reminder names one open habit with Done and Not today. This worker
   cannot read the app's storage (localStorage is the page's alone), so a Done is written to an
   inbox in IndexedDB, which the app applies through its own change() the next time it runs — at
   once, if a window is open, because it is told to. Then the next question replaces this one
   under the same tag, quietly, until the list in the notification's data runs out. */
// Android draws the badge from its alpha alone, so it is a white shape on nothing
const ICON = "icons/icon-192.png", BADGE = "icons/badge-96.png";
const ASK_ACTIONS = [{ action: "done", title: "Done" }, { action: "skip", title: "Not today" }];
function inboxAdd(x) {
  return new Promise((res, rej) => {
    const r = indexedDB.open("ascend-inbox", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("marks", { autoIncrement: true });
    r.onerror = () => rej(r.error);
    r.onsuccess = () => {
      const db = r.result, tx = db.transaction("marks", "readwrite");
      tx.objectStore("marks").add(x);
      tx.oncomplete = () => { db.close(); res(); };
      tx.onerror = () => { db.close(); rej(tx.error); };
    };
  });
}
async function answer(data, action) {
  const q = Array.isArray(data.q) ? data.q : [], i = data.i | 0, cur = q[i];
  let done = data.done | 0;
  if (action === "done" && cur) {
    await inboxAdd({ d: data.d, s: cur.s, h: cur.h, test: !!data.test, t: Date.now() });
    done++;
  }
  const next = i + 1;
  if (next < q.length) {
    await self.registration.showNotification(q[next].n, {
      body: `${q[next].a} · ${next + 1} of ${q.length}`, icon: ICON, badge: BADGE, tag: "ascend-daily",
      renotify: false, silent: true, data: { ...data, i: next, done }, actions: ASK_ACTIONS,
    });
  } else {
    await self.registration.showNotification("Mettle", {
      body: done ? `That's the day. ${done} marked done.` : "That's the day. See you tomorrow.",
      icon: ICON, badge: BADGE, tag: "ascend-daily", renotify: false, silent: true, data: {},
    });
  }
  const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const c of list) c.postMessage({ type: "inbox" });
}

// The evening reminder carries data.review: a tap opens the swipe review, in the window that
// is already open (a message the page listens for) or in a new one (?review=1). A tap on one of
// its buttons is answered above, without opening anything.
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  if (e.action === "done" || e.action === "skip") {
    e.waitUntil(answer(e.notification.data || {}, e.action).catch(() => {}));
    return;
  }
  const data = e.notification.data || {};
  const review = !!data.review;
  // a routine's notification starts that routine (its id is a habit id: letters, digits, - and _)
  const routine = typeof data.routine === "string" && /^[a-z0-9][a-z0-9_-]{0,39}$/.test(data.routine) ? data.routine : "";
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if ("focus" in c) {
        if (review) c.postMessage({ type: "review" });
        else if (routine) c.postMessage({ type: "routine", id: routine });
        return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(review ? "./?view=today&review=1" : routine ? "./?view=today&routine=" + routine : "./?view=today");
    })
  );
});
