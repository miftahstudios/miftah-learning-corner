export interface ArticleMeta {
  slug: string;
  title: string;
  /** ≤ 60 chars, used as <title> */
  seoTitle: string;
  /** 140–155 chars */
  description: string;
  subject: 'Dhikr' | 'Prayer' | 'Youth Life' | 'Seerah & Belief' | 'Madih & Music' | 'Newsroom';
  /** ISO date the page was first published */
  date: string;
  updated?: string;
  /** true until body text is sourced AND religiously reviewed */
  draft: boolean;
  /** Planning outline for an unfinished article (not shown on the site). */
  covers?: string[];
  /** Social-share image path (1200×630); defaults to the site-wide OG image. */
  ogImage?: string;
  related?: string[];
}

const modules = import.meta.glob<{
  frontmatter: Omit<ArticleMeta, 'slug'>;
  Content: any;
  getHeadings?: () => { depth: number; slug: string; text: string }[];
  rawContent?: () => string;
}>(
  '../content/articles/*.md',
  { eager: true },
);

function toISODate(d: string | Date): string {
  // YAML may hand back a Date object or a full ISO timestamp string;
  // both reduce to their 'YYYY-MM-DD' prefix.
  return d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10);
}

/** Published articles only: an article with draft: true gets no page and appears nowhere. */
export function getArticles() {
  return Object.entries(modules)
    .map(([file, m]) => ({
      ...m.frontmatter,
      // YAML parses an unquoted date into a Date object; normalise to an ISO
      // 'YYYY-MM-DD' string so templates can format it as text.
      date: toISODate(m.frontmatter.date),
      updated: m.frontmatter.updated ? toISODate(m.frontmatter.updated) : undefined,
      slug: file.split('/').pop()!.replace(/\.md$/, ''),
      Content: m.Content,
      headings: m.getHeadings ? m.getHeadings().filter((h) => h.depth === 2 || h.depth === 3) : [],
      readMins: m.rawContent ? Math.max(1, Math.round(m.rawContent().split(/\s+/).length / 200)) : undefined,
    }))
    .filter((a) => !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const SUBJECTS = ['Dhikr', 'Prayer', 'Youth Life', 'Seerah & Belief', 'Madih & Music', 'Newsroom'] as const;
