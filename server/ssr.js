// Server-side render of article pages so crawlers (Google, AdSense) see real text.
const fs = require('fs');
const path = require('path');
const db = require('./db');
const { box } = require('./affiliate');

const SITE = 'https://aapa.pk';
const ogImage = post => fs.existsSync(path.join(__dirname, '..', 'public', 'og', post.slug + '.png')) ? `${SITE}/og/${encodeURIComponent(post.slug)}.png` : post.coverImage;
const tpl = () => fs.readFileSync(path.join(__dirname, '..', 'public', 'article.html'), 'utf8');
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// SEO: category hubs give every good article a crawlable internal link (Search Console showed 383 "Discovered - not indexed" with zero internal links).
const CATS = {
  'health': ['Health & Disease Prevention', 'Sehat Aur Bimariyon Se Bachao', 'Aam bimariyon ki alamaat, wajohat, bachao aur doctor se kab milein: CDC, NHS, WHO jaise mustanad zaraye ke hawale ke saath Roman Urdu mein.'],
  'gharelu-totkay': ['Gharelu Totkay & Remedies', 'Gharelu Totkay: Kya Kaam Karta Hai, Kya Nahi', 'Desi totkon ka sach: kis totke ke peeche tehqeeq hai, kis ke peeche nahi, aur kab ghar ke bajaye doctor ke paas jana chahiye.'],
  'beauty-skin-care': ['Beauty & Skin Care', 'Jild, Baal Aur Khoobsurti', 'Jild aur baalon ke aam masail ki wajohat aur dekhbhal ke woh tareeqay jin ke peeche tibbi saboot maujood hai.'],
  'weight-loss': ['Weight Loss & Diet', 'Wazan Kam Karna Aur Diet', 'Wazan kam karne ke mehfooz aur haqeeqat-pasand tareeqay, tez diet ke daawon ka sach, aur ghar ke khane se plan.'],
  'nutrition': ['Nutrition & Desi Recipes', 'Ghiza Aur Desi Khana', 'Roz ke desi khane mein kya kitna khayein: protein, iron, calcium, pani aur chai coffee ka hisaab mustanad hawalon ke saath.']
};
const catSlug = name => Object.keys(CATS).find(k => CATS[k][0] === name);
const words = p => String(p.content).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
// ponytail: fixed 500-word cutoff marks the 2016 Facebook-import posts as thin (noindex, out of sitemap). Rewrite a post past 500 words and it is indexable again.
const isThin = p => words(p) < 500;
const good = cat => db.getPosts().filter(p => !isThin(p) && (!cat || p.category === cat));
const day = p => String(p.updatedAt || p.createdAt || '').slice(0, 10);
const link = p => `<a href="/article/${encodeURIComponent(p.slug)}">${esc(p.title)}</a>`;
const crumbs = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const page = f => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');

function related(post) {
  const slug = catSlug(post.category);
  const items = good(post.category).filter(p => p.slug !== post.slug).slice(0, 6);
  if (!slug || !items.length) return '';
  return `<nav class="related-articles" aria-label="Mazeed parhein" style="margin:28px 0;padding:16px 18px;border:1px solid #e2e8f0;border-radius:10px">` +
    `<h2 style="margin:0 0 8px;font-size:1.15rem">Mazeed parhein</h2><ul style="margin:0 0 8px 18px">${items.map(p => `<li>${link(p)}</li>`).join('')}</ul>` +
    `<a href="/category/${slug}">${esc(CATS[slug][1])}: tamam mazameen &rarr;</a></nav>`;
}

// Traffic: readers arrive from the Facebook page; share buttons push articles into WhatsApp groups, the follow box brings them back.
const FB_PAGE = 'https://www.facebook.com/lifestylefitnessbykhawar';
const btn = (href, bg, label) => `<a href="${href}" target="_blank" rel="noopener" style="display:inline-block;margin:0 8px 8px 0;padding:9px 16px;border-radius:8px;background:${bg};color:#fff;font-weight:600;text-decoration:none">${label}</a>`;
function share(post, heading) {
  const url = `${SITE}/article/${encodeURIComponent(post.slug)}`;
  return `<div class="share-bar" style="margin:18px 0">${heading ? `<p style="margin:0 0 8px;font-weight:600">${heading}</p>` : ''}` +
    btn('https://wa.me/?text=' + encodeURIComponent(post.title + ' ' + url), '#25d366', 'WhatsApp par bhejein') +
    btn('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '#1877f2', 'Facebook par share karein') + '</div>';
}
const follow = () => `<div class="follow-box" style="margin:28px 0;padding:16px 18px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe">` +
  `<p style="margin:0 0 10px"><strong>Roz naye sehat ke mazameen</strong> seedhe apni Facebook feed mein parhein.</p>${btn(FB_PAGE, '#1877f2', 'Aapa.PK page follow karein')}</div>`;
// Two same-category links before the 4th section: readers who stop halfway still see a next article.
function inline(post) {
  const items = good(post.category).filter(p => p.slug !== post.slug).slice(6, 8);
  return items.length ? `<p class="inline-related" style="margin:18px 0;padding:12px 16px;border-left:4px solid #007a78;background:#f0fdfa"><strong>Yeh bhi parhein:</strong> ${items.map(link).join(' &middot; ')}</p>` : '';
}

function renderHome() {
  const blocks = Object.keys(CATS).map(slug => {
    const items = good(CATS[slug][0]);
    return `<div style="margin-bottom:22px"><h3 style="margin:0 0 6px"><a href="/category/${slug}">${esc(CATS[slug][1])}</a></h3>` +
      `<ul style="margin:0 0 6px 18px;line-height:1.7">${items.slice(0, 6).map(p => `<li>${link(p)}</li>`).join('')}</ul>` +
      `<a href="/category/${slug}">Tamam ${items.length} mazameen dekhein &rarr;</a></div>`;
  }).join('');
  const section = `<section class="container" id="topicIndex" style="padding:10px 20px 40px"><div class="section-header"><h2>Mauzoo Ke Hisaab Se <span>Mazameen</span></h2></div>${blocks}</section>\n\n  <!-- Medical Footer -->`;
  return page('index.html').replace('<!-- Medical Footer -->', section);
}

function renderCategory(slug) {
  if (!CATS[slug]) return null;
  const [name, title, intro] = CATS[slug];
  const url = `${SITE}/category/${slug}`;
  const items = good(name);
  const ld = [crumbs([['Home', SITE + '/'], [title, url]]),
    { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description: intro, url,
      mainEntity: { '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/article/${encodeURIComponent(p.slug)}` })) } }];
  const list = items.map(p => `<article style="padding:14px 0;border-bottom:1px solid #e2e8f0"><h2 style="margin:0 0 4px;font-size:1.15rem">${link(p)}</h2>` +
    `<p style="margin:0;color:#475569">${esc(p.summary || '')}</p></article>`).join('');
  const others = Object.keys(CATS).filter(k => k !== slug).map(k => `<a href="/category/${k}">${esc(CATS[k][1])}</a>`).join(' &middot; ');
  return page('about.html')
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)} | Aapa.PK</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(intro)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`)
    .replace(/(<main class="container">)[\s\S]*?(<\/main>)/, `$1<div class="legal-container"><p style="font-size:.9rem"><a href="/">Home</a> &rsaquo; ${esc(title)}</p>` +
      `<h1>${esc(title)}</h1><p>${esc(intro)}</p>${list}<p style="margin-top:20px">Doosre mauzoo: ${others}</p></div>$2`);
}

function renderArticle(slug) {
  const post = db.getPostBySlug(slug);
  if (!post) return null;
  const url = `${SITE}/article/${encodeURIComponent(post.slug)}`;
  const desc = post.metaDescription || post.summary || post.title;
  const toc = (post.tableOfContents || []).map(t => `<li><a href="#${esc(t.id)}">&bull; ${esc(t.title)}</a></li>`).join('');
  const cslug = catSlug(post.category);
  const ld = [cslug ? crumbs([['Home', SITE + '/'], [CATS[cslug][1], `${SITE}/category/${cslug}`], [post.title, url]]) : null, {
    '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: desc,
    image: ogImage(post), mainEntityOfPage: url, datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    author: { '@type': 'Organization', name: 'Aapa.PK Editorial Team' },
    publisher: { '@type': 'Organization', name: 'Aapa.PK', url: SITE + '/' }
  }].filter(Boolean);
  // ponytail: fake "medically reviewed by <doctor>" banner removed - those names were not real reviewers.
  const byline = `<div class="article-trust-banner"><div class="trust-item"><span>By <strong>Aapa.PK Editorial Team</strong></span></div>` +
    `<div class="trust-item" style="margin-left:auto"><span style="font-size:.8rem;color:#64748b">${esc(post.readTime)}</span></div></div>`;
  const body = String(post.content).replace(/<div class="article-ad-slot"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/g, '').replace('<h2 id="s4"', inline(post) + '<h2 id="s4"');

  return tpl()
    .replace(/(<meta name="robots" content=")[^"]*/, (m, a) => isThin(post) ? a + 'noindex, follow' : m)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(post.title)} | Aapa.PK</title>`)
    .replace(/(id="metaDescription" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(id="canonicalLink" href=")[^"]*/, `$1${url}`)
    .replace(/(id="ogTitle" content=")[^"]*/, `$1${esc(post.title)}`)
    .replace(/(id="ogDescription" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(id="ogImage" content=")[^"]*/, `$1${esc(ogImage(post))}`)
    .replace(/(<script type="application\/ld\+json" id="articleJsonLd">)[\s\S]*?(<\/script>)/, `$1${JSON.stringify(ld)}$2`)
    .replace(/<body>/, '<body data-ssr="1">')
    .replace(/<a href="[^"]*"( class="article-category-link" id="articleCategory">)[^<]*/, (m, rest) => `<a href="${cslug ? '/category/' + cslug : '/'}"${rest}${esc(post.category)}`)
    .replace(/(id="articleHeadline">)[^<]*/, `$1${esc(post.title)}`)
    .replace(/<!-- Healthline Medical Review Trust Banner -->[\s\S]*?(?=\s*<\/div>\s*<!-- Article Hero)/, byline)
    .replace(/(id="articleCoverImage")( alt="[^"]*")?/, `$1 alt="${esc(post.title)}"`)
    .replace(/(<img src=")("\s+id="articleCoverImage")/, `$1${esc(post.coverImage)}$2`)
    .replace(/(id="articleBody">)[\s\S]*?(<\/main>)/, `$1${share(post)}${body}${share(post, 'Yeh maloomat kisi ke kaam aa sakti hai? Aage bhejein:')}${follow()}${box(post.slug)}${related(post)}$2`)
    .replace(/(id="tocList">)[\s\S]*?(<\/ul>)/, `$1${toc}$2`);
}

function sitemap() {
  const u = (loc, p, mod) => `<url><loc>${SITE}${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}<priority>${p}</priority></url>`;
  const posts = good();
  // static URLs match each page's own canonical tag
  const pages = [u('/', 1.0, day(posts[0] || {}))].concat(
    Object.keys(CATS).map(k => u('/category/' + k, 0.9, day(good(CATS[k][0])[0] || {}))),
    ['/shop', '/about.html', '/contact.html', '/privacy-policy.html', '/terms.html'].map(l => u(l, 0.5)));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.concat(posts.map(p => u(`/article/${encodeURIComponent(p.slug)}`, 0.8, day(p)))).join('')}</urlset>`;
}

module.exports = { renderArticle, renderHome, renderCategory, sitemap };
