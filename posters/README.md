# HokaiStore poster styles

Eight numbered poster styles, each copied from a reference design (`refs/style-N.jpg`).
Every style makes two 1080×1350 posters per game:

- **front**: game, hero art, what we sell, how to order
- **packages**: the price list for that game

Open `gallery.html` in a browser to compare them.

| # | Style | Reference look |
|---|-------|----------------|
| 1 | Editorial War | White editorial, rulers, red serif headline |
| 2 | Purple HUD | Sci-fi frame, purple digits, nameplate card |
| 3 | Fire Dossier | Orange file panel + flame art column |
| 4 | Rose Editorial | Muted rose magazine grid |
| 5 | Living Shadow | Black/chrome triptych |
| 6 | Grunge Vision | Ink splatter, purple wash, code logs |
| 7 | Teal HUD | Style 2 frame in teal, sans type |
| 8 | X-Ray Infographic | X-ray hero with callout tags |

## Files

- `data/games.js`: games, copy and prices. Add a game by copying the `mlbb` block.
- `styles/style-N.html`: one template per style (`_hud.js` is shared by 2 and 7).
- `assets/`: hero art, logos, QR codes, textures.
- `render.js`: renders PNGs into `out/style-N/<game>-front.png` and `-packages.png`.

## Render

```bash
node posters/render.js            # every style, every game
node posters/render.js 3 mlbb     # style 3, MLBB only
node posters/render.js 3 all      # style 3, every game
```

Needs Node and Playwright with Chromium.

## News / leak posters (all styles)

`data/news.js` holds one entry per post (title, subtitle, tag, caption, image in `assets/news/`); `style: N` picks which of the 8 templates renders it.
`node posters/render.js news` renders all of them to `final/news/NN-id.png`; pass ids to render some (`news zetian,kof`).
An entry with `table` instead of `img` renders a price/plan table (see `drawplan`).
