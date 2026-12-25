/** What a wiki page does by itself: the search, the tables that sort, and the boxes that are closed on a phone. Everything can be read without it. */
type Entry = [slug: string, title: string, kind: string, late: 0 | 1, heads: [string, string][], also: string[], facts: string, first: 0 | 1];
interface Hit { score: number; href: string; text: string; under: string; kind: string; late: boolean; first: number }

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '');
let index: Promise<Entry[]> | null = null;

/** The best answers first: the name itself, a name that begins so, a word of a name, another name for it, a heading, a line of the infobox. */
function look(all: Entry[], asked: string, base: string): Hit[] {
  const q = fold(asked.trim());
  if (!q) return [];
  const words = q.split(/\s+/), hits: Hit[] = [];
  const near = (name: string) => { const n = fold(name); return n === q ? 0 : n.startsWith(q) ? 1 : ` ${n}`.includes(` ${q}`) ? 2 : n.includes(q) ? 3 : words.every((w) => n.includes(w)) ? 4 : -1; };
  for (const [slug, title, kind, late, heads, also, facts, first] of all) {
    const add = (score: number, text = title, under = '', at = '') => hits.push({ score, href: `${base}${slug}/${at}`, text, under, kind, late: !!late, first });
    const t = near(title);
    if (t >= 0) { add(t); continue; }
    if (late) continue; // what comes late in the story is found by its own name only
    const other = also.find((a) => near(a) >= 0);
    if (other) { add(5 + near(other) / 10, other, title); continue; }
    const head = q.length > 2 ? heads.find(([, h]) => near(h) >= 0 && near(h) < 3) : undefined;
    if (head) { add(6, title, head[1], `#${head[0]}`); continue; }
    if (q.length > 2 && words.every((w) => ` ${fold(facts)}`.includes(` ${w}`))) add(7);
  }
  return hits.sort((a, b) => a.score - b.score || b.first - a.first || a.text.length - b.text.length || (a.text < b.text ? -1 : 1)).slice(0, 40);
}

function search(root: HTMLElement) {
  const input = root.querySelector('input')!, panel = root.querySelector<HTMLElement>('.wiki-found')!, list = panel.querySelector('ul')!, none = panel.querySelector<HTMLElement>('.wiki-none')!, said = root.querySelector<HTMLElement>('.wiki-said')!;
  let at = -1, turn = 0;
  const links = () => [...list.querySelectorAll('a')];
  const close = () => { panel.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); at = -1; };
  const pick = (n: number) => { const L = links(); if (!L.length) return; at = (n + L.length) % L.length; L.forEach((a, i) => { const on = i === at; a.parentElement!.setAttribute('aria-selected', String(on)); if (on) { a.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', a.parentElement!.id); } }); };
  const show = async () => {
    const mine = ++turn, asked = input.value;
    if (!asked.trim()) { close(); said.textContent = ''; return; }
    let hits: Hit[] = [], failed = false;
    try { hits = look(await (index ??= fetch(root.dataset.index!).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })), asked, root.dataset.base!); } catch { index = null; failed = true; }
    if (mine !== turn) return;
    list.replaceChildren(...hits.map((h, n) => {
      const li = document.createElement('li'), a = document.createElement('a'), name = document.createElement('span'), kind = document.createElement('small');
      li.id = `wiki-hit-${n}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
      a.href = h.href; a.tabIndex = -1; name.textContent = h.under ? `${h.text}: ${h.under}` : h.text; kind.textContent = h.late ? `${h.kind}. ${root.dataset.late}` : h.kind;
      a.append(name, kind); li.append(a); return li;
    }));
    none.hidden = hits.length > 0; none.textContent = failed ? root.dataset.broken! : root.dataset.none!;
    said.textContent = hits.length ? root.dataset.found!.replace('{n}', String(hits.length)) : none.textContent;
    panel.hidden = false; input.setAttribute('aria-expanded', 'true'); at = -1; input.removeAttribute('aria-activedescendant');
  };
  input.addEventListener('input', show);
  input.addEventListener('focus', () => { if (input.value.trim()) show(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pick(at + (e.key === 'ArrowDown' ? 1 : at < 0 ? 0 : -1)); }
    else if (e.key === 'Enter') { const L = links(); if (!panel.hidden && L.length) { e.preventDefault(); L[Math.max(at, 0)].click(); close(); } }
    else if (e.key === 'Escape') { close(); }
  });
  list.addEventListener('click', close);
  document.addEventListener('pointerdown', (e) => { if (root.isConnected && !root.contains(e.target as Node)) close(); });
}

/** Numbers by size, everything else by the alphabet; a dash is always last. */
function sortable(table: HTMLTableElement) {
  const body = table.tBodies[0], heads = [...table.querySelectorAll<HTMLButtonElement>('thead button')];
  const value = (row: HTMLTableRowElement, c: number) => row.cells[c].textContent!.trim(), number = (s: string) => { const m = /^[^\d]{0,2}([\d,]+(?:\.\d+)?)/.exec(s); return m ? Number(m[1].replace(/,/g, '')) : NaN; };
  heads.forEach((b) => b.addEventListener('click', () => {
    const c = Number(b.dataset.col), th = b.parentElement!, down = th.getAttribute('aria-sort') === 'ascending', rows = [...body.rows], real = rows.map((r) => value(r, c)).filter((v) => v !== '–'), counts = real.length > 0 && real.every((v) => !Number.isNaN(number(v)));
    rows.sort((x, y) => { const a = value(x, c), z = value(y, c); if (a === '–' || z === '–') return a === z ? 0 : a === '–' ? 1 : -1; const d = counts ? number(a) - number(z) : a.localeCompare(z, 'en'); return down ? -d : d; });
    heads.forEach((h) => h.parentElement!.removeAttribute('aria-sort')); th.setAttribute('aria-sort', down ? 'descending' : 'ascending'); body.append(...rows);
  }));
}

const phone = () => window.matchMedia('(max-width: 760px)').matches;
/** The contents and the boxes at the foot take a whole phone screen each, so there they start closed. */
const settle = () => { if (phone()) document.querySelectorAll<HTMLDetailsElement>('.wiki details[data-wide]').forEach((d) => { d.open = false; }); };
/** A link to something inside a fold opens the fold. */
const unfold = () => { const to = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (to && to.closest('.wiki')) for (let d = to.closest('details'); d; d = d.parentElement?.closest('details') ?? null) d.open = true; };

function start() {
  const wiki = document.querySelector<HTMLElement>('.wiki');
  if (!wiki || wiki.dataset.ready) return;
  wiki.dataset.ready = '1'; settle(); unfold();
  wiki.querySelectorAll<HTMLElement>('.wiki-search').forEach(search);
  wiki.querySelectorAll<HTMLTableElement>('table[data-sort]').forEach(sortable);
}
start();
document.addEventListener('astro:after-swap', start);
document.addEventListener('astro:page-load', start);
window.addEventListener('hashchange', unfold);
