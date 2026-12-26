# Profile README source

The profile at [github.com/operatoruplift](https://github.com/operatoruplift) is a stack of pictures drawn from HTML, so it can look like [rvaclassic.xyz](https://rvaclassic.xyz/): the same type, the taped head and the koi.

- `content.mjs` holds every word, number and link. Facts come from rvaclassic.xyz. `*Stars*` set a word in the italic.
- `theme.mjs` holds the colors, the fonts and the shared styles.
- `cards/` holds one template per section, and `cards/index.mjs` sets their order.
- `koi/` draws the pond. The fish are the portfolio's own, on closed paths so that the picture loops.

Three things decide how it is drawn:

- **Two sizes.** GitHub shrinks a wide picture to fit a phone until its text cannot be read, so every card is also laid out for phones. README.md picks by window width.
- **The opening moves.** On a laptop and on a phone it is an SVG in which the cards slide in behind the head and come to rest. The slide ends after a few seconds because GitHub has no pause button for this kind of picture. People who ask their device for less motion get the still.
- **The pond is a GIF**, because GitHub does put a pause button on GIFs.

```sh
npm install
npm run build              # draw img/, write README.md, run the checks
npm run render -- wins cta # redraw only these cards
npm run preview            # README pictures: laptop, tablet and phone, light and dark (.preview/)
npm run capture            # refresh the live-site screenshots in src/assets/builds/
npm run check -- --remote  # after a push: the published pictures match img/
```

Set `CHROMIUM=/path/to/chrome` to use a browser other than the one Playwright downloads. The renderer stops on a missing font or picture, text that is cut off, too small or outside its card, and anything that eats into a card's margin.

## Where the art comes from

- `assets/portfolio/` is from the portfolio's repository, [send-matt-to-breakpoint](https://github.com/operatoruplift/send-matt-to-breakpoint/blob/main/dist/portfolio/assets/editorial/README.md), which says how each piece was made. The head and shoulders belong to the "Lumen & Co." website template that the portfolio follows; the color and the lettering on the tape were changed.
- Photos, posters and video stills are Matt's own or show Matt at the event named beside them. The Velocity Esports photo is by Andrew Sim.
- Logos belong to their owners. The Candles wordmark and homepage picture are from buycandles.xyz.
- The Operator Uplift screens are captures of the live app as a guest (26 December 2026), and the lake behind them is from its own site.
- `assets/posts/` holds the pictures of the posts on X: their own photos and frames of their videos, prepared for the portfolio. The boarding pass is drawn from the flight in its post.
- The Last Alive title card is a frame of Matt's film. The Afterglow Da Nang poster is the event's own, from luma.com/8kd0nfau.
- DM Serif Display and Inter are used under the SIL Open Font License; the license texts are in `assets/fonts/`.
