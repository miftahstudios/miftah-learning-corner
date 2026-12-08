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
  /** "What this article will cover" — shown on draft pages */
  covers?: string[];
  related?: string[];
}

const modules = import.meta.glob<{ frontmatter: Omit<ArticleMeta, 'slug'>; Content: any }>(
  '../content/articles/*.md',
  { eager: true },
);

export function getArticles() {
  return Object.entries(modules)
    .map(([file, m]) => ({
      ...m.frontmatter,
      slug: file.split('/').pop()!.replace(/\.md$/, ''),
      Content: m.Content,
    }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const SUBJECTS = ['Dhikr', 'Prayer', 'Youth Life', 'Seerah & Belief', 'Madih & Music', 'Newsroom'] as const;
