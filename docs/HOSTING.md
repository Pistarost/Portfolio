# How the site is put together, and what GitHub Pages can and cannot do

The source is on `main`. What visitors see is the content of `site/`, on `gh-pages`: one commit, replaced as a whole each
time. Publishing is a decision for the owner.

## Make it

Node 22 or newer, and both app repositories next to this one.

```
node tools/build-apps.mjs      # builds Mettle and Oakling from their main branches, in .build/
node tools/assemble.mjs        # puts everything together in site/, and looks for private things in it
node tools/prove.mjs           # opens it in a browser and checks the apps against each other
node tools/serve.mjs           # http://localhost:4173/Portfolio/
```

- For another folder: `--base my/folder` on assemble, prove and serve. For the root of a host: `--base .`
  (In Git Bash leave the first slash out.) The app builds do not have to be made again.
- `--site https://…` on build-apps is the address in the picture of a shared link. It is
  https://pistarost.github.io unless you say otherwise.
- When one of the apps looks different: `node tools/renew.mjs`. It builds both from their main branches and renews
  everything in the room that copies them: the garden's colours and the spot where the flight ends, the pictures in the
  drawn window and on the shelf, the drawn medal, the picture of a shared link. It says what is left to do by hand and lays
  old and new side by side in `.build/renewed.png`.
- **The game Everglades: Overgrowth** is one file, `front/everglades/overgrowth.html`, as it leaves its own
  repository (0.3.0, commit `c38c70218`), without the one `<meta>` line that is only for search inside a tool. For a newer one, put the new file in its place and run `assemble.mjs`: it stops
  when the game asks another server for something, stores things under new names, or no longer keeps the notch clear.
  It is not under this repository's licence (`NOTICE`), and its notice goes along to `overgrowth/`.
- The page shows one name, Pistarost, and no way to write to them and no link to GitHub. The owner decided so.
- **Do not publish a site that `check-site.mjs` fails.** It looks for the names on this PC, e-mail addresses, tokens,
  links to a GitHub profile, paths, source maps and notes. Extra words go in `private-words.local.txt`, which git ignores.
- Commit as Pistarost. Git on this PC has a real name and e-mail as its default, and commits here are public:
  `git -c user.name=Pistarost -c user.email=Pistarost@users.noreply.github.com commit`

## The way back to the room

An app fills the whole window, so `assemble.mjs` puts a strip on top of both and of the game, in the copies here only
([`front/way-back.html`](../front/way-back.html)). All three keep the top of every screen clear for a phone's notch;
the strip makes that clear part 44 px taller and stands in it, so it covers nothing.

- It goes back to the room you came from, still open behind the app, in its own light and language. That works without
  a connection. Opened offline with no room behind it, it says that the room needs the internet.
- An app installed on its own has no strip.
- **Mettle opens as an example** (`?demo=1`): a made-up year, held in memory, that neither reads nor writes the visitor's
  own days. "Start your own" in it opens the real Mettle. The example keeps no offline copy; the real one does.
- **Back in Mettle:** its welcome opens by itself and used to count as a step, and the reload when its worker takes over
  added a second one, so a first visit needed three presses of Back. In this copy the welcome is no step. A sheet you
  open yourself still closes with Back.
- If Mettle changes in one of these places, `assemble.mjs` stops and says which.
- Check: `node tools/prove.mjs --only back,game` (it needs a graphics card, and opens no window).

## Two apps and a game on one address

A browser keeps data per address, and everything under `pistarost.github.io` is one address, whatever the folder.

| Shared thing | Mettle | Oakling | Everglades: Overgrowth | Can they meet? |
|---|---|---|---|---|
| localStorage | `ascend.…` | `ll-theme` | `greensward.v1`, `greensward.v1.before` | No (the front page keeps `pistarost.light`, and `pistarost.room` for the visit) |
| IndexedDB | `ascend-inbox`, `ascend.photos` | `language-learner` | none | No |
| Service worker | `mettle/` only | `oakling/` only | `overgrowth/` only (this site's own, `front/everglades/overgrowth-sw.js`) | No |
| Caches | `ascend-v9` | `ll-shell-v9`, `ll-assets-v9` | `overgrowth-…` | **They did**, see below |

**Found and fixed here:** Mettle's service worker deletes every cache that is not its own, so opening Mettle deleted
Oakling's offline copy. `assemble.mjs` changes that one line in the copy it ships. It belongs in Mettle's own
`sw.js`; when it is there, the script notices and does nothing. `assemble.mjs --as-built` leaves the fault in,
and `prove.mjs` then fails, which shows that the check works.

What stays shared, and cannot be helped on one address:

- "Clear site data" in the browser clears both apps and the game at once. Each app's own Erase clears only itself.
- Any other site published from the same GitHub account shares the address too, and its scripts could read what the
  apps keep. Publish only things you trust there.
- Moving to another address (a domain of its own, say) leaves people's days and words behind on the old one. Each
  app can save a copy to a file and load it again.

## Security headers

GitHub Pages lets nobody set a header. Read from two of its sites on 2026-12-23: it sends none of these.

| Header the apps would send | On Pages | Covered by the page itself? |
|---|---|---|
| Content-Security-Policy | Lost | **Yes, nearly all.** Both apps carry it in a `<meta>` tag: scripts, connections, pictures and forms are limited to this address |
| … `frame-ancestors`, X-Frame-Options | Lost | **No.** A `<meta>` policy cannot hold it, so another site could show the apps in a frame. There is no account or money in them to trick anyone out of |
| Referrer-Policy | Lost | Mettle: yes, in a `<meta>` tag. Oakling: no, but browsers already send only the site's name to other sites |
| X-Content-Type-Options | Lost | No. Pages sends the right type for every kind of file here, so little is lost |
| Permissions-Policy | Lost | No. Neither app asks for the camera, microphone or location |
| Cross-Origin-Opener-Policy | Lost | No. Neither app opens other windows it would have to be kept apart from |
| Cache-Control on `sw.js` and the pages | Always ten minutes | Browsers check a service worker past that cache, so an update arrives within ten minutes |

A host that can send headers (Cloudflare Pages, Netlify) would bring all of them back with one `_headers` file.
