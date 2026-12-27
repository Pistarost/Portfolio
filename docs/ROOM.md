# The room in 3D

The front page is a drawing made of HTML and CSS. It is complete without anything on this page. After it has
loaded, `front/room.js` fetches `front/room3d.js`, which builds the same room in 3D behind the words and fades the
drawing off it. The words, the buttons and the links are HTML in both.

- **Source:** `room3d/room.js` (the room, light, camera, the strike, the flight, the leap), `room3d/medal.js` (the medal),
  `room3d/garden.js` (the garden outside the window), `room3d/island.js` (the island behind the picture) and
  `room3d/pot.js` (the pot and the slimes).
- **Build:** `node tools/build-room.mjs` writes `front/room3d.js`: one file with the parts of three.js 0.188.0 that
  are used, 191 KB to send. It is committed, so `tools/assemble.mjs` needs neither three.js nor a bundler. The
  3D uses the page's own font; it loads nothing else.
- **Check:** `node tools/prove.mjs --only room,window,island,game`. It needs a graphics card and opens no window.

## How it hangs together

- **The style sheet is the layout.** Every object is built at the size and place its drawn twin has on the page
  (`measure()`), so one room fits every screen. Move `.medal` in the CSS and the 3D medal moves.
- **A page under 50 px either way is no page.** Browsers make one 1 by 1 for a moment, for a picture of the whole page
  or in a hidden frame. `relay()` is the only way to a new layout, and it waits for a real size.
- **It draws only what it must.** When only the garden and the pot move, only those two places are drawn again, at half the frames. After
  40 seconds without a hand on the page the wind drops, and then nothing is drawn at all. A button that shows up under
  the Tab key ("Stop the movement") does the same at once.
- **Who gets the drawing instead:** anyone who asked for less motion or less data, a browser without WebGL 2 or
  without a real graphics card, and a device that stays too slow after the room has already lowered its resolution
  and dropped the lamp's shadow. If building fails for any reason, the drawing is still there.
- **The medal** is Mettle's own: seven days round it, a bar for every habit kept, longer the longer it has been kept.
  In front it is silver; its back is blank until the die lands, then it is gold. The bars are built, not painted, so they catch the light one after the other when it turns.
  They come from `room3d/mettle.json`, which `tools/renew.mjs` reads off the running app.
- **It opens into Mettle as one movement.** On the shelf it shows a whole week that was won, in silver; the die
  strikes the same week in gold. While the gold side faces you, the other side becomes today's medal, in the metal
  Mettle has for it that day (steel, bronze, silver or gold). It turns once more and lands on the place
  where Mettle's own medal stands (`medalBox` in `room3d/room.js`), with Mettle's ground round it. The last picture goes
  along, and `front/way-back.html` lets go of it when the app's medal (`data-room="medal"`) is there. All of it comes
  from `room3d/mettle.json`, which `tools/renew.mjs --only mettle` reads off the app.
- **Metal reflects two small rooms** made for it (`surroundings()`), one for day and one for night. three.js 0.188 also
  mirrors the even room light in metal, which makes gold look like caramel; `onlyReflects` takes that out again.

## The garden and the flight into Oakling

- **It is Oakling's own garden.** The flowers, the oak, the hills and the house are the app's drawings and colours, drawn
  again in `garden.js`: paper cut-outs without outlines, on one sheet for the day and one for the night, sent to the graphics
  card in one go. In front stand six rows of flowers, each of one kind; behind them lie four drifts, bands of one colour.
  As the camera comes near, a drift fades and its flowers open out of it (`far` in the shader). Wind, growing up and leaning to the hand happen in the shader. The oak is the size a year of lessons
  grows. The bee is this site's own.
- **The flight ends where the app begins.** Oakling's garden is a drawing in true perspective, so there is one place in
  the 3D garden from which it looks exactly like the app's first screen: the acorn, the 14 seeds, the path. `firstDay()`
  works that place out with the app's own numbers, and the camera lands there. If the app's light differs from the
  room's, the sun rises or sets on the way.
- **The last picture goes along.** It waits in `sessionStorage`, and `front/way-back.html` paints it over Oakling's page
  until the app has drawn its own garden (two to four seconds on a first visit, when Oakling stores its words). Then it
  draws in to that place and lets go, after nine seconds at the latest.
- **A second press or Escape** opens the app at once. The button under the window is a plain link without a flight.
- **Oakling's garden fills its screen**: it is as wide as the window, and as high as the window less so much, but never lower
  than so much. `renew.mjs` reads both numbers for every width, and `appBox()` works with them.
- **When Oakling changes its first screen**, `node tools/prove.mjs --only window` fails: it compares the last picture of
  the flight with the app's garden. The numbers to change are in `firstDay()` and `appBox()`.

## The pot and the slime

- **It is Everglades: Overgrowth in one picture**, so it needs no words: a gourd that spits seeds, and a slime that would
  like to get past it. Plant and slime look as they do in the game (its Spitgourd, its Dollop), and that look is not under this
  repository's licence. A hand near them, and they look up.
- **Touch it** and the gourd shoots. The slime comes at you and sticks to the glass, and while it sticks there the game
  loads behind it. The last picture goes along; `front/way-back.html` holds it until the game has built its isle, then it
  slides down. So it does not matter how the game's first screen looks, or on what size of page.
- **On a narrow page** the pot has a second shelf under the first, with the picture above the slimes.
- A second touch or Escape opens the game at once. The button is a plain link.
- **Check:** `node tools/prove.mjs --only game`.

## The picture and the island

- **It is Everglades' own small engine**, the one that draws the flight on the game's website: `front/everglades/`, 860 KB
  to send, with a notice. It is not under this repository's licence. `room3d/island.js` is only the frame around it.
- **Nothing of it is loaded before a hand comes near the frame.** Until then two stills hang there, one for the day and
  one for the night. They were taken with the engine from the place in `STILL`, so the live picture starts as the
  same one. The page without 3D shows them too, and there the picture is a link to the game's page.
- **Touch it** and the camera goes through the frame while the island opens up behind it: the engine's canvas lies over
  the room's, cut to the opening. While the engine is still loading, the camera leans in and waits.
- **You stay over the island** for as long as you like: drag, pinch or wheel, or the arrow, plus and minus keys. The
  link to the game's page and the way back stand on the plate. Back, Escape and the button all lead to the room.
  While the island is still loading, Escape turns round, and a second click means "straight there" as soon as it can be.
- **Known flaw: a stop after the way back.** Back in the room nothing moves for about a second, once. The page asks for
  pictures faster than the graphics card draws them, and the rest is worked off at the landing (measured in a test
  browser, on a computer with built-in graphics). So the pictures a second counted in the page are what it asks for,
  not what is seen. Tried on 2026-12-25 and taken out again: no new picture while two are unfinished (`fenceSync` in
  `tick()`). On a phone's size the stop fell from 1.3 to 0.4 s, on a computer's only from 1.3 to 1.1 s. Next to try, on
  a PC with nothing else to do: a smaller picture during the flight, and what else is drawn at the landing.
- **A device that cannot run it**, or an island that does not come, opens the game's page instead.
- **Check:** `node tools/prove.mjs --only island`.
