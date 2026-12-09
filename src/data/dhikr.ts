/**
 * Dhikr for the counter.
 * Wording: imported from Adhkar Arcade (miftahstudios/adhkar-arcade, content/data.js)
 * by scripts/import-adhkar.mjs into dhikr.json — re-run the script to pick up changes.
 *
 * SOURCES: the arcade data carries no citations, and religious wording is published
 * with its source from Hannah's Drive / AICP library. Add each one below by id, e.g.
 *   'ayat-al-kursi': "Qur'an 2:255",
 * Until a source is added, the site shows a visible placeholder. Never invent one.
 * (Kept here, not in dhikr.json, so re-importing never wipes them.)
 */
import data from './dhikr.json';

export const DHIKR_SOURCES: Record<string, string> = {};

export type SetName = 'morning' | 'evening' | 'anytime';
export interface Dhikr {
  id: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  count: number;
  note: string | null;
  source: string | null;
}

const byId = new Map(data.dhikr.map((d) => [d.id, { ...d, source: DHIKR_SOURCES[d.id] ?? null } as Dhikr]));

export const DHIKR_SETS: { name: SetName; label: string; items: Dhikr[] }[] = [
  { name: 'morning', label: 'Morning', items: data.sets.morning.map((id) => byId.get(id)!).filter(Boolean) },
  { name: 'evening', label: 'Evening', items: data.sets.evening.map((id) => byId.get(id)!).filter(Boolean) },
  { name: 'anytime', label: 'Anytime', items: data.sets.anytime.map((id) => byId.get(id)!).filter(Boolean) },
];

export const DHIKR_MISSING_SOURCES = [...byId.values()].filter((d) => !d.source).map((d) => d.id);

/** localStorage key for the daily adhkar checklist (shared by the Dhikr tab and the home card). */
export const ADHKAR_KEY = 'miftah-adhkar-v3';
