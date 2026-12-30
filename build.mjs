// THE HEARST FILE — static site generator.
// Usage: node build.mjs   → writes docs/ (GitHub Pages serves /docs on main).
import { mkdirSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { entries, meta, credits } from './entries.mjs';

const DOCS = join(import.meta.dirname, 'docs');
const slugs = new Set(entries.map((e) => e.slug));

const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

// [[slug]] / [[slug|text]] cross-links, **bold**, *italic*. `rel` is the path prefix to reach site root.
function markup(raw, rel) {
  let s = esc(raw);
  s = s.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, slug, text) => {
    if (!slugs.has(slug)) throw new Error(`Unknown cross-link [[${slug}]] in: ${raw.slice(0, 60)}…`);
    const label = text ?? entries.find((e) => e.slug === slug).title;
    return `<a href="${rel}${slug}/">${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

const plain = (raw) =>
  raw.replace(/\[\[(?:[a-z0-9-]+)\|([^\]]+)\]\]/g, '$1').replace(/\[\[([a-z0-9-]+)\]\]/g, (m, s) => {
    const e = entries.find((x) => x.slug === s);
    return e ? e.title : s;
  }).replaceAll('*', '');

const FAVICON =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>🏰</text></svg>";

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">`;

function head({ title, desc, path, ogImg, jsonLd, rel }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${meta.baseUrl}${path}">
${path ? '' : '<link rel="alternate" type="application/json" href="file.json" title="The Hearst File as JSON">\n'}<link rel="icon" href="${FAVICON}">
${FONTS}
<link rel="stylesheet" href="${rel}styles.css">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${meta.baseUrl}img/${ogImg}">
<meta property="og:type" content="article">
<meta property="og:url" content="${meta.baseUrl}${path}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>`;
}

function masthead(rel) {
  return `<header class="mast">
  <div class="mast__row">
    ${rel ? `<a class="mast__title" href="${rel}">THE HEARST FILE</a>` : '<h1 class="mast__title">THE HEARST FILE</h1>'}
    <a class="mast__chip" href="${meta.home}" title="PointCast — a living broadcast from El Segundo">POINTCAST&nbsp;·&nbsp;CH.ESC</a>
  </div>
  <div class="mast__strip"><span>${meta.edition}</span><span>${entries.length} ENTRIES</span><span>SAN SIMEON · CALIFORNIA</span><span>UPDATED ${meta.published}</span></div>
</header>`;
}

function footer(rel) {
  return `<footer class="foot">
  <p class="foot__line">THE HEARST FILE is a reference shelf of <a href="${meta.home}">PointCast</a>, a living broadcast from El Segundo, California. Filed to the wire as <a href="${meta.blockUrl}">block 0578</a>, channel ESC.</p>
  <p class="foot__line foot__line--dim">Compiled by ${meta.editor} · ${meta.published} · text CC0 · photographs credited per image · hosted on GitHub Pages</p>
</footer>`;
}

function infoboxHtml(e, rel) {
  const ib = e.infobox;
  const rows = ib.facts
    .map(([k, v]) => `<tr><th>${markup(k, rel)}</th><td>${markup(v, rel)}</td></tr>`)
    .join('\n');
  return `<aside class="infobox">
  <div class="infobox__head">${esc(e.title).toUpperCase()}</div>
  <img src="${rel}img/${ib.img}" alt="${esc(ib.alt)}" loading="lazy">
  <p class="infobox__cap">${markup(ib.cap, rel)} <span class="credit">${esc(ib.credit)}</span></p>
  <table>${rows}</table>
</aside>`;
}

function articlePage(e, i) {
  const rel = '../';
  const alpha = [...entries].sort((a, b) => a.title.localeCompare(b.title));
  const ai = alpha.findIndex((x) => x.slug === e.slug);
  const prev = alpha[(ai - 1 + alpha.length) % alpha.length];
  const next = alpha[(ai + 1) % alpha.length];
  const toc = e.sections
    .map((s, n) => `<li><a href="#s${n + 1}"><span class="toc__n">${n + 1}</span> ${esc(s.h)}</a></li>`)
    .join('\n');

  const sections = e.sections
    .map((s, n) => {
      const figs = s.figs ?? (s.fig ? [s.fig] : []);
      const figHtml = figs
        .map(
          (f) => `<figure><img src="${rel}img/${f.src}" alt="" loading="lazy"><figcaption>${markup(f.cap, rel)} <span class="credit">${esc(f.credit)}</span></figcaption></figure>`
        )
        .join('\n');
      return `<section id="s${n + 1}"><h2>${esc(s.h)}</h2>\n${s.ps.map((p) => `<p>${markup(p, rel)}</p>`).join('\n')}\n${figHtml}</section>`;
    })
    .join('\n');

  const seealso = e.seealso
    .map((s) => {
      const t = entries.find((x) => x.slug === s);
      return `<a class="sa" href="${rel}${s}/"><span class="sa__k">${esc(t.kicker)}</span>${esc(t.title)}</a>`;
    })
    .join('\n');

  const sources = e.sources
    .map((s) => `<li><a href="${s.url}" rel="noopener">${esc(s.label)}</a></li>`)
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: e.title,
    description: plain(e.dek),
    image: `${meta.baseUrl}img/${e.infobox.img}`,
    datePublished: meta.published,
    author: { '@type': 'Organization', name: 'PointCast', url: meta.home },
    isPartOf: { '@type': 'CreativeWork', name: meta.title, url: meta.baseUrl },
  };

  return (
    head({
      title: `${e.title} — ${meta.title}`,
      desc: plain(e.dek),
      path: `${e.slug}/`,
      ogImg: e.infobox.img,
      jsonLd,
      rel,
    }) +
    masthead(rel) +
    `<main class="article">
  <div class="crumbs"><a href="${rel}">ALL ENTRIES</a> / <span>${esc(e.kicker)}</span></div>
  <h1>${esc(e.title)}</h1>
  <p class="dek">${markup(e.dek, rel)}</p>
  ${e.hatnote ? `<p class="hatnote">${markup(e.hatnote, rel)}</p>` : ''}
  ${infoboxHtml(e, rel)}
  <nav class="toc"><div class="toc__head">CONTENTS</div><ol>${toc}</ol></nav>
  ${sections}
  <section class="seealso"><h2>See also</h2><div class="sa-grid">${seealso}</div></section>
  <section class="sources"><h2>Sources</h2><ol>${sources}</ol></section>
  <nav class="pn">
    <a href="${rel}${prev.slug}/">← ${esc(prev.title)}</a>
    <a href="${rel}">INDEX</a>
    <a href="${rel}${next.slug}/">${esc(next.title)} →</a>
  </nav>
</main>` +
    footer(rel) +
    `</body></html>`
  );
}

function indexPage() {
  const rel = '';
  const cards = entries
    .map(
      (e, i) => `<a class="card" href="${e.slug}/">
  <span class="card__n">${String(i + 1).padStart(2, '0')}</span>
  <img src="img/${e.infobox.img}" alt="" loading="lazy">
  <span class="card__k">${esc(e.kicker)}</span>
  <span class="card__t">${esc(e.title)}</span>
  <span class="card__d">${esc(plain(e.dek))}</span>
</a>`
    )
    .join('\n');

  const creditRows = credits
    .map(([f, c]) => `<tr><th>${esc(f)}</th><td>${esc(c)}</td></tr>`)
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: meta.title,
    description: meta.tagline,
    url: meta.baseUrl,
    hasPart: entries.map((e) => ({
      '@type': 'Article',
      headline: e.title,
      url: `${meta.baseUrl}${e.slug}/`,
    })),
  };

  return (
    head({
      title: 'The Hearst File: Hearst Castle, W. R. Hearst and Citizen Kane',
      desc: 'Ten short, cross-linked entries on Hearst Castle, William Randolph Hearst, Julia Morgan, Marion Davies, Citizen Kane and San Simeon, each with its sources.',
      path: '', ogImg: 'og.jpg', jsonLd, rel,
    }) +
    masthead(rel) +
    `<main class="home">
  <figure class="hero"><img src="img/hero.jpg" alt="Engraved illustration of Hearst Castle on its hill above fog, zebras grazing below" fetchpriority="high"><figcaption>The Enchanted Hill above the morning fog. <span class="credit">Illustration generated with ChatGPT for this file, 2026.</span></figcaption></figure>
  <p class="lede">${esc(meta.tagline)} Ten entries, cross-referenced like the encyclopedias that used to live in hallway bookcases: a castle that was never finished, the publisher who kept building it, the architect who made it stand, the movie that turned it into a tomb, and the zebras who outlasted everyone.</p>
  <p class="lede lede--dim">Start anywhere. Every road leads back up the hill.</p>
  <div class="grid">${cards}</div>
  <section class="about">
    <h2>About this file</h2>
    <p>THE HEARST FILE is Edition 001 of the PointCast reference shelf — small, finished encyclopedias on one obsession at a time, written to be read in an evening and linked like a garden path. Text is CC0; take what you want. Photographs are public-domain or Creative Commons as credited below; three illustrations were generated with ChatGPT image generation and are noted as such wherever they appear.</p>
    <table class="credits">${creditRows}</table>
  </section>
</main>` +
    footer(rel) +
    `</body></html>`
  );
}

const CSS = `/* THE HEARST FILE — wiki grammar, PointCast bones. */
:root{
  --paper:#fcfbf6; --ink:#16140f; --dim:#6b665a; --rule:#d9d4c6; --rule-soft:#e8e4d8;
  --link:#1a3fb8; --violet:#534AB7; --violet-ink:#ffffff; --box:#f5f2e9;
  --sans:'Inter',system-ui,sans-serif; --mono:'JetBrains Mono',ui-monospace,monospace;
}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-text-size-adjust:100%}
body{background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:16.5px;line-height:1.68}
img{max-width:100%;display:block}
a{color:var(--link);text-decoration:none}
a:hover{text-decoration:underline}
.credit{font-family:var(--mono);font-size:10px;color:var(--dim);text-transform:uppercase;letter-spacing:.04em}

/* masthead */
.mast{border-top:5px solid var(--ink);border-bottom:2px solid var(--ink);background:var(--paper)}
.mast__row{max-width:1020px;margin:0 auto;padding:18px 20px 10px;display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.mast__title{margin:0;font-weight:800;font-size:clamp(26px,5.4vw,44px);letter-spacing:-.02em;color:var(--ink)}
a.mast__title:hover{text-decoration:none;color:var(--violet)}
.mast__chip{font-family:var(--mono);font-size:11px;font-weight:600;background:var(--violet);color:var(--violet-ink);padding:4px 8px;white-space:nowrap}
.mast__chip:hover{text-decoration:none;background:var(--ink)}
.mast__strip{max-width:1020px;margin:0 auto;padding:0 20px 10px;display:flex;flex-wrap:wrap;gap:6px 22px;font-family:var(--mono);font-size:10.5px;color:var(--dim);text-transform:uppercase;letter-spacing:.06em}

/* home */
.home{max-width:1020px;margin:0 auto;padding:26px 20px 60px}
.hero{border:2px solid var(--ink)}
.hero img{width:100%}
.hero figcaption{padding:8px 12px;font-size:13px;color:var(--dim);border-top:1px solid var(--rule)}
.lede{max-width:760px;margin:26px 0 0;font-size:19px;line-height:1.6}
.lede--dim{margin-top:8px;color:var(--dim);font-size:16px}
.grid{margin-top:30px;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}
.card{border:2px solid var(--ink);background:#fff;color:var(--ink);display:flex;flex-direction:column;position:relative;transition:transform .08s ease}
.card:hover{text-decoration:none;transform:translate(-2px,-2px);box-shadow:4px 4px 0 var(--violet)}
.card__n{position:absolute;top:8px;left:8px;z-index:2;font-family:var(--mono);font-size:11px;font-weight:600;background:var(--ink);color:#fff;padding:2px 7px}
.card img{width:100%;aspect-ratio:16/10;object-fit:cover;border-bottom:2px solid var(--ink)}
.card__k{font-family:var(--mono);font-size:10px;font-weight:600;color:var(--violet);letter-spacing:.08em;padding:10px 14px 0}
.card__t{font-weight:800;font-size:21px;letter-spacing:-.01em;padding:2px 14px 0}
.card__d{font-size:13.5px;color:var(--dim);line-height:1.5;padding:6px 14px 14px}
.about{margin-top:44px;border:2px solid var(--ink);background:var(--box);padding:20px 22px}
.about h2{font-size:15px;font-family:var(--mono);text-transform:uppercase;letter-spacing:.08em;margin-bottom:10px}
.about p{max-width:760px;font-size:14.5px}
.credits{margin-top:16px;width:100%;border-collapse:collapse;font-size:12.5px}
.credits th{font-family:var(--mono);font-size:10.5px;text-align:left;vertical-align:top;padding:6px 14px 6px 0;color:var(--dim);font-weight:600;width:34%}
.credits td{padding:6px 0;border-top:1px solid var(--rule)}
.credits th{border-top:1px solid var(--rule)}

/* article */
.article{max-width:1020px;margin:0 auto;padding:26px 20px 60px}
.crumbs{font-family:var(--mono);font-size:10.5px;letter-spacing:.06em;color:var(--dim);text-transform:uppercase}
.crumbs a{color:var(--violet)}
.article h1{font-size:clamp(30px,6vw,46px);font-weight:800;letter-spacing:-.02em;line-height:1.08;margin:10px 0 6px}
.dek{font-size:19px;color:var(--dim);max-width:640px;line-height:1.5;margin-bottom:6px}
.hatnote{font-style:italic;font-size:13.5px;color:var(--dim);border-left:3px dotted var(--rule);padding-left:12px;margin:12px 0 0;max-width:640px}
.infobox{float:right;width:330px;margin:18px 0 18px 30px;border:2px solid var(--ink);background:#fff}
.infobox__head{background:var(--violet);color:#fff;font-family:var(--mono);font-size:11px;font-weight:600;letter-spacing:.08em;padding:6px 10px}
.infobox img{width:100%;border-bottom:1px solid var(--rule)}
.infobox__cap{font-size:12px;color:var(--dim);padding:8px 10px;line-height:1.5;border-bottom:1px solid var(--rule)}
.infobox table{width:100%;border-collapse:collapse;font-size:12.5px}
.infobox th{font-family:var(--mono);font-size:9.5px;text-transform:uppercase;letter-spacing:.05em;text-align:left;vertical-align:top;padding:7px 8px 7px 10px;color:var(--dim);font-weight:600;width:38%;border-top:1px solid var(--rule-soft)}
.infobox td{padding:7px 10px 7px 0;border-top:1px solid var(--rule-soft);line-height:1.45}
.toc{display:inline-block;border:2px solid var(--ink);background:var(--box);padding:12px 18px 12px 14px;margin:22px 0 8px}
.toc__head{font-family:var(--mono);font-size:10px;font-weight:600;letter-spacing:.1em;color:var(--dim);margin-bottom:6px}
.toc ol{list-style:none}
.toc li{margin:3px 0;font-size:14px}
.toc a{color:var(--ink)}
.toc a:hover{color:var(--violet);text-decoration:none}
.toc__n{font-family:var(--mono);font-size:10.5px;color:var(--violet);font-weight:600;margin-right:6px}
.article section{margin-top:26px}
.article h2{font-size:24px;font-weight:800;letter-spacing:-.01em;border-bottom:1px solid var(--rule);padding-bottom:6px;margin-bottom:12px}
.article p{max-width:640px;margin-bottom:14px}
.article figure{max-width:640px;border:2px solid var(--ink);margin:18px 0}
.article figure img{width:100%}
.article figcaption{font-size:12.5px;color:var(--dim);padding:8px 12px;line-height:1.5;border-top:1px solid var(--rule)}
.seealso .sa-grid{display:flex;flex-wrap:wrap;gap:10px;max-width:640px}
.sa{border:1.5px solid var(--ink);padding:8px 14px 9px;color:var(--ink);background:#fff;display:flex;flex-direction:column;min-width:130px}
.sa:hover{text-decoration:none;background:var(--violet);color:#fff}
.sa:hover .sa__k{color:#e8e5ff}
.sa__k{font-family:var(--mono);font-size:9px;font-weight:600;letter-spacing:.08em;color:var(--violet)}
.sources ol{max-width:640px;margin-left:20px;font-size:13.5px}
.sources li{margin:4px 0}
.pn{clear:both;display:flex;justify-content:space-between;gap:12px;border-top:2px solid var(--ink);margin-top:40px;padding-top:14px;font-family:var(--mono);font-size:12px}
.pn a{color:var(--ink)}
.pn a:hover{color:var(--violet)}

/* footer */
.foot{border-top:2px solid var(--ink);background:var(--box)}
.foot__line{max-width:1020px;margin:0 auto;padding:14px 20px 0;font-size:13.5px}
.foot__line--dim{color:var(--dim);font-size:11.5px;font-family:var(--mono);padding-bottom:18px;padding-top:6px}

@media (max-width:720px){
  .infobox{float:none;width:100%;margin:18px 0}
  .article p,.dek{max-width:none}
}
`;

// ---- build ----
// docs/img is maintained by hand; remove only generated output.
mkdirSync(DOCS, { recursive: true });
for (const name of readdirSync(DOCS)) {
  if (name === 'img') continue;
  rmSync(join(DOCS, name), { recursive: true, force: true });
}

writeFileSync(join(DOCS, '.nojekyll'), '');
writeFileSync(join(DOCS, 'styles.css'), CSS);
writeFileSync(join(DOCS, 'index.html'), indexPage());
for (const [i, e] of entries.entries()) {
  mkdirSync(join(DOCS, e.slug), { recursive: true });
  writeFileSync(join(DOCS, e.slug, 'index.html'), articlePage(e, i));
}
// agent-legible mirror, PointCast habit
writeFileSync(
  join(DOCS, 'file.json'),
  JSON.stringify(
    {
      ...meta,
      entries: entries.map((e) => ({
        slug: e.slug,
        url: `${meta.baseUrl}${e.slug}/`,
        kicker: e.kicker,
        title: e.title,
        dek: plain(e.dek),
        sections: e.sections.map((s) => s.h),
        seealso: e.seealso,
        sources: e.sources,
      })),
    },
    null,
    2
  )
);
console.log(`built ${entries.length} entries + index → docs/`);
