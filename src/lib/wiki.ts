/**
 * The Keystone Valley Wiki. Its pages arrive finished from the game (tools/wiki-export.mjs in the game's
 * repository) as src/data/wiki/*.json; nothing is written here by hand. This file only turns them into addresses and HTML.
 */
import { url } from './url';
import pagesJson from '../data/wiki/pages.json';
import siteJson from '../data/wiki/site.json';

export interface Block {
  t: 'p' | 'h3' | 'ul' | 'ol' | 'quote' | 'img' | 'table' | 'todo';
  text?: string; items?: string[]; src?: string; alt?: string; cap?: string;
  cols?: string[]; rows?: string[][]; sort?: boolean; icons?: string[]; spoiler?: boolean; n?: number;
}
export interface Section { id: string; h: string; blocks: Block[]; spoiler?: boolean }
export interface Picture { src: string; alt: string; w: number; h: number }
export interface WikiPage {
  slug: string; title: string; type: string; id: string; cats: string[]; desc: string; img?: Picture;
  lead: Block[]; facts: Record<string, string>; sections: Section[]; nav: string[]; spoiler?: boolean; also?: string[];
}
export interface NavBox { title: string; rows: { h: string; links: string[]; spoiler?: boolean }[] }
export interface Category { title: string; pages: string[]; desc: string }
interface Site {
  /** Where the game itself is played. */
  game: string;
  /** The page a new player reads first. */
  start: string;
  home: { welcome: Block[]; path: string[]; tiles: { title: string; link: string; text: string; img: string }[]; counts: [string, string][]; more: string[]; desc: string; links: Record<string, string> };
  nav: Record<string, NavBox>; cats: Record<string, Category>; titles: Record<string, string>; late: string[];
  labels: Record<string, Record<string, string>>; types: Record<string, string>; words: Record<string, string>;
}

export const pages = pagesJson as unknown as WikiPage[];
export const site = siteJson as unknown as Site;
export const bySlug = new Map(pages.map((p) => [p.slug, p]));
export const late = new Set(site.late);

/** One of the wiki's own words, with its {gaps} filled. */
export const say = (key: string, gaps: Record<string, string | number> = {}): string => {
  const t = site.words[key];
  if (t === undefined) throw new Error(`The wiki has no words for "${key}"`);
  return t.replace(/\{(\w+)\}/g, (_, k) => String(gaps[k]));
};

export const wikiUrl = (slug = ''): string => url(slug ? `/wiki/${slug}/` : '/wiki/');
export const picture = (src: string): string => url(`/wiki/img/${src}`);
export const catPath = (c: string): string => `/wiki/category/${c}/`;

const escape = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** [[address|words]] becomes a link. A link to an address that does not exist stops the build. */
export const html = (s: string): string => escape(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, slug, label) => {
  if (!bySlug.has(slug)) throw new Error(`A wiki page links to "${slug}", which is no page`);
  return `<a href="${wikiUrl(slug)}">${label}</a>`;
});
export const plain = (s: string): string => s.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1');
/** The page a cell opens with, if it opens with a link. */
export const first = (s: string): WikiPage | undefined => bySlug.get(/^\[\[([^|\]]+)\|/.exec(s)?.[1] ?? '');
/** The small picture of a thing, for the head of its row in a table. */
export const rowIcon = (s: string): string | undefined => { const i = first(s)?.img; return i && i.src.startsWith('icons/') ? i.src : undefined; };

/** Browser title: at most 60 characters as the site's own check counts them, so a long name takes the short ending. */
export const docTitle = (name: string): string => {
  const long = `${name} | ${say('wiki')}`;
  return long.replace(/'/g, '&#39;').length <= 60 ? long : `${name} | Miftah`;
};

/** The list a page belongs to, for the line above its title. */
const PARENT: Record<string, string> = { skill: 'skills', quest: 'quests', region: 'regions', place: 'places', person: 'people', item: 'items', set: 'clothing', armour: 'armour', system: 'systems', station: 'stations', node: 'gathering' };
export const crumbs = (p: WikiPage): { name: string; path: string }[] => {
  const up = PARENT[p.type] && site.home.links[PARENT[p.type]];
  return [{ name: say('short'), path: '/wiki/' }, ...(up ? [{ name: site.titles[up], path: `/wiki/${up}/` }] : []), { name: p.title, path: `/wiki/${p.slug}/` }];
};

/** The menu beside every page. */
export const menu = (): { h: string; links: [string, string][] }[] => {
  const L = site.home.links, to = (k: string): [string, string] => [L[k], site.titles[L[k]]], guide = pages.filter((p) => p.type === 'guide').map((p): [string, string] => [p.slug, p.title]);
  return [
    { h: say('guides'), links: guide },
    { h: say('valley'), links: ['skills', 'quests', 'regions', 'places', 'people', 'systems'].map(to) },
    { h: say('things'), links: ['items', 'equipment', 'weapons', 'armour', 'clothing', 'stations', 'gathering'].map(to) },
  ];
};

/** What the search looks through: [address, name, kind, 1 if it is late in the story, headings as [anchor, words], other names, words of the infobox, 1 for the kinds that go first among equals]. */
const FIRST = ['skill', 'quest', 'region', 'place', 'person', 'system', 'guide'];
export const searchIndex = () => [
  ...pages.map((p) => [p.slug, p.title, site.types[p.type], late.has(p.slug) ? 1 : 0, p.sections.map((s) => [s.id, plain(s.h)]), p.also ?? [], plain(Object.values(p.facts).join(' · ')), FIRST.includes(p.type) ? 1 : 0]),
  ...Object.entries(site.cats).map(([c, k]) => [`category/${c}`, k.title, site.types.category, 0, [], [], '', 0]),
];
