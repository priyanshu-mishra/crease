# Crease

Fold one sheet of paper by hand, from the map fold used on a satellite to the base of the paper crane, or draw a crease pattern of your own.

**[Open it in your browser](https://priyanshu-mishra.github.io/crease/)**

![Crease](docs/screenshot.jpg)

## How to use it

- Take hold of the paper and pull.
- Tap a crease to turn it from a mountain into a valley.
- Draw your own pattern, and save it as a print or an SVG.

## How it works

Every edge of the triangles is a stiff bar, every crease is a small spring that wants to turn, and every face a spring that wants to stay flat. For your own patterns it checks two flat-folding rules (Maekawa’s and Kawasaki’s) at every inner point and marks the ones that break them.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes a static site in `dist`, and `npm test` runs the checks in `src/room/check.mts`.

## Where things are

Everything specific to it is in `src/room`. The page around it (`src/main.tsx`, `src/base.css`) is a thin frame. [AGENTS.md](AGENTS.md) maps the files and gives the rules for changing them, and [LOG.md](LOG.md) records what changed and when.

Every push to `main` runs the checks, builds the site and publishes it to GitHub Pages.

## Credits

- The simulation method is from Ghassaei, Demaine and Gershenfeld, “Fast, Interactive Origami Simulation using GPU Computation” (2018).
- Set in Zen Antique and Zen Kaku Gothic New, loaded from Google Fonts.
- I built this with AI coding tools as a side quest for my portfolio, [priyanshu-mishra](https://github.com/priyanshu-mishra).
