// README order and the file-naming contract shared by render.mjs, readme.mjs and check.mjs.
// Each block is one paragraph on the profile: a full-width card, a pair of tiles, or the chips.
import { VIEWS } from '../theme.mjs';
import { buildsIntro, candles, moreBuilds, tiles, uplift } from './build.mjs';
import { chips, cta, quotes } from './close.mjs';
import { events, film, media, posts, press } from './create.mjs';
import { hero } from './hero.mjs';
import { intro, numbers } from './intro.mjs';
import { before, pond, pondFacts, wins } from './story.mjs';

const pairs = (list) => list.reduce((rows, card, i) => (i % 2 ? rows : [...rows, list.slice(i, i + 2)]), []);
const full = (...cards) => cards.map((card) => ({ layout: 'full', cards: [card] }));

const BLOCKS = [
  ...full(hero, intro, numbers, uplift, candles, buildsIntro),
  ...pairs(tiles).map((row) => ({ layout: 'pair', cards: row })),
  ...full(moreBuilds, wins, before, pond, pondFacts, events, film, posts, media, press, quotes, cta),
  { layout: 'chips', cards: chips },
];

const ids = BLOCKS.flatMap((block) => block.cards.map((card) => card.id));
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
if (duplicates.length) throw new Error(`Duplicate card ids: ${duplicates.join(', ')}`);

// File stems follow README order so img/ reads top to bottom: "00-hero", "06-tile-cold".
// Chips keep their id ("chip-x") so adding a section does not rename them.
export const CARDS = BLOCKS.flatMap((block) => block.cards).map((card, i) => ({
  ...card,
  file: card.chip ? card.id : `${String(i).padStart(2, '0')}-${card.id}`,
}));

const byId = new Map(CARDS.map((card) => [card.id, card]));
export const SEQUENCE = BLOCKS.map((block) => ({ ...block, cards: block.cards.map((card) => byId.get(card.id)) }));

// A card is drawn for laptops and for phones. Chips are small enough to need only one drawing,
// and the pond is one GIF, so that GitHub gives it a pause button.
export const viewsOf = (card) => (card.chip || card.gif ? ['wide'] : ['wide', 'phone']);
export const widthOf = (card, view) => (card.widths ?? VIEWS)[view];
const suffix = (view) => (view === 'phone' ? '-phone' : '');
export const stillName = (card, view) => `${card.file}${suffix(view)}.${card.gif ? 'gif' : 'webp'}`;
export const movingName = (card, view) => `${card.file}${suffix(view)}.svg`;
export const filesOf = (card) => viewsOf(card).flatMap((view) => [stillName(card, view), ...(card.moving ? [movingName(card, view)] : [])]);
export const expectedFiles = () => CARDS.flatMap(filesOf);
