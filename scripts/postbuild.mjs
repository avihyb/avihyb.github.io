// Runs after `ng build`. GitHub Pages only serves files that exist, so every route other than
// "/" used to fall through to 404.html: it looked fine in a browser, but link previews (LinkedIn,
// WhatsApp, Slack) and search engines saw an HTTP 404. This writes a real page for each route,
// with that route's own title, description and canonical URL, so each one answers 200.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'docs';
const SITE = 'https://avihyb.github.io';

// Older CLI layouts put the bundle in docs/browser; flatten it if present.
const nested = join(OUT, 'browser');
if (existsSync(nested)) {
  for (const f of readdirSync(nested)) cpSync(join(nested, f), join(OUT, f), { recursive: true });
  rmSync(nested, { recursive: true, force: true });
}

const ROUTES = [
  {
    path: 'home',
    // Same page as "/", so point search engines at the root rather than count it twice.
    canonical: `${SITE}/`,
    title: 'Avihay Ben David | Full Stack Developer',
    description: 'Full stack developer. Building Bamitz, a booking marketplace for hair and beauty, plus Filming It All, Climate Support and Quadnty. Projects, story, and contact.',
  },
  {
    path: 'projects',
    title: 'Projects | Avihay Ben David',
    description: 'Four products, Bamitz, Filming It All, Climate Support and Quadnty, plus academic work in C++, Python and Java.',
  },
  {
    path: 'contact',
    title: 'Contact | Avihay Ben David',
    description: 'Reach Avihay Ben David by email, LinkedIn or GitHub.',
  },
  {
    path: 'privacy',
    title: 'Privacy | Avihay Ben David',
    description: 'Privacy notice for avihyb.github.io.',
  },
];

const shell = readFileSync(join(OUT, 'index.html'), 'utf8');

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function replaceOnce(html, pattern, value, label) {
  if (!pattern.test(html)) throw new Error(`postbuild: could not find ${label} in index.html`);
  return html.replace(pattern, value);
}

function pageFor(route) {
  const url = route.canonical ?? `${SITE}/${route.path}`;
  const t = esc(route.title);
  const d = esc(route.description);
  let html = shell;
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${t}</title>`, '<title>');
  html = replaceOnce(html, /(<meta name="description" content=")[^"]*(")/, `$1${d}$2`, 'meta description');
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`, 'canonical');
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`, 'og:title');
  html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`, 'og:description');
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`, 'og:url');
  return html;
}

for (const route of ROUTES) {
  const dir = join(OUT, route.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), pageFor(route));
}

// Unknown paths still boot the app (it redirects them home), but keep answering 404.
writeFileSync(join(OUT, '404.html'), shell);
writeFileSync(join(OUT, '.nojekyll'), '');

console.log(`postbuild: wrote ${ROUTES.map(r => '/' + r.path).join(', ')}, 404.html`);
