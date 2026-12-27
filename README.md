# Portfolio

The website of Pistarost: small apps and a game you can open right on the page.

- **Mettle**, a habit tracker that strikes every week you keep into a medal.
- **Oakling**, short German lessons that grow a garden.
- **Everglades: Overgrowth**, a game about a garden that stops slime, and drinks what it drops.
- **Everglades**, an adventure on islands in the sky. Open alpha coming soon: https://playeverglades.pages.dev

To open it on a PC, double-click `Open the portfolio.cmd`, or run `node tools/serve.mjs --open`.
`tools/desktop-shortcut.ps1` puts a shortcut on the desktop that does the same without a window.

The front page is in [`front/`](front): one page, with its words in English and Hungarian in `words.json`. Its room is
a drawing first; where a graphics card can carry it, the same room in 3D takes the drawing's place
([`docs/ROOM.md`](docs/ROOM.md)). The two
apps and the game come from their own repositories. How the site is put together and checked is in
[`docs/HOSTING.md`](docs/HOSTING.md).

The code is under the MIT licence. Everything in [`front/everglades/`](front/everglades) is from the games Everglades
and Everglades: Overgrowth, copyright Pistarost, all rights reserved, and not under that licence ([`NOTICE`](NOTICE)).
