/**
 * Prérendu SEO, lancé après `vite build` (voir package.json).
 *
 * Le site est une application monopage : sans ce script, /prestations,
 * /galerie et /contact renvoient le même index.html que l'accueil (même
 * title, même description, canonical vers l'accueil). Google les considère
 * alors comme des doublons.
 *
 * Ce script crée, à partir de dist/index.html, un fichier HTML par page
 * (dist/prestations.html, dist/galerie.html, dist/contact.html,
 * dist/mentions-legales.html) et une vraie page dist/404.html, chacun avec :
 *   - son title, sa meta description, son canonical, ses balises Open Graph
 *     et Twitter ;
 *   - un contenu de repli lisible sans JavaScript (H1 + texte + liens) ;
 *   - un fil d'Ariane BreadcrumbList en JSON-LD.
 * React remplace ce contenu de repli au chargement, comme sur l'accueil.
 * public/.htaccess sert ensuite /prestations -> prestations.html, etc.
 *
 * Usage : tsx scripts/prerender.ts [dossier_de_sortie]   (défaut : dist)
 * Aucune donnée n'est inventée : tout reprend le contenu déjà publié.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PAGE_SEO, SITE_URL, SITE_NAME } from '../src/seo';
import type { Page } from '../src/types';

const outDir = process.argv[2] || 'dist';
const template = readFileSync(join(outDir, 'index.html'), 'utf-8');

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const NAV = `
      <nav>
        <a href="/">Accueil</a>
        <a href="/prestations">Prestations</a>
        <a href="/galerie">Réalisations</a>
        <a href="/contact">Contact</a>
        <a href="/mentions-legales">Mentions légales</a>
      </nav>`;

const CONTACT_BLOCK = `
      <h2>Nous contacter</h2>
      <p>
        MTC RUN CONSTRUCTION<br />
        45 Allée des Basilics, Bois Rouge, 97460 Saint-Paul, La Réunion<br />
        Téléphone : <a href="tel:+262692596520">0692 59 65 20</a><br />
        E-mail : <a href="mailto:mtcrunconstruction@gmail.com">mtcrunconstruction@gmail.com</a><br />
        Du lundi au vendredi de 8h à 18h, intervention sur toute l'île de La Réunion.
      </p>`;

// Contenu de repli par page : repris du contenu déjà publié sur le site
// (src/data.ts, composants de page). À garder synchronisé.
const FALLBACK: Partial<Record<Page, string>> = {
  prestations: `
    <header>
      <h1>Charpente, menuiserie et aménagements bois sur mesure</h1>
      <p>
        Nos domaines d'expertise : charpente traditionnelle, menuiserie et aménagements
        extérieurs en bois à La Réunion, pour les particuliers comme pour les
        professionnels du bâtiment.
      </p>
    </header>
    <main>
      <h2>Menuiserie bois</h2>
      <p>Conception, fabrication fine et pose de menuiseries bois haut de gamme : portes, fenêtres, agencements et finitions sur mesure.</p>
      <ul>
        <li>Huisseries et blocs-portes</li>
        <li>Agencements intérieurs</li>
        <li>Menuiseries extérieures sur mesure</li>
        <li>Savoir-faire traditionnel et essences locales</li>
      </ul>

      <h2>Aménagement bois : terrasses, varangues, pergolas</h2>
      <p>Aménagements extérieurs artisanaux : terrasses, varangues, garde-corps et pergolas.</p>
      <ul>
        <li>Terrasses en bois</li>
        <li>Varangues sur mesure</li>
        <li>Pergolas</li>
        <li>Habillages et plages de piscine</li>
      </ul>

      <h2>Charpente bois</h2>
      <p>Conception, taillage et élévation de charpentes traditionnelles apparentes, conçues pour résister au climat et aux vents cycloniques.</p>
      <ul>
        <li>Charpentes traditionnelles apparentes</li>
        <li>Structures en bois massif</li>
        <li>Assemblages à tenons et mortaises</li>
        <li>Kiosques traditionnels</li>
      </ul>

      <h2>Projets de particuliers</h2>
      <p>Rénovations, restructurations de l'existant et agencements extérieurs clés en main sur mesure.</p>

      <h2>Projets professionnels</h2>
      <p>Une offre réunissant menuiserie, aménagement et charpente bois pour les logements collectifs et les bâtiments professionnels et commerciaux.</p>

      <p><a href="/contact">Demander un devis gratuit</a> · <a href="/galerie">Voir nos réalisations</a></p>
      ${CONTACT_BLOCK}
      ${NAV}
    </main>`,
  galerie: `
    <header>
      <h1>Nos réalisations bois à La Réunion</h1>
      <p>
        Charpente traditionnelle, aménagements en bois et menuiseries sur mesure :
        une sélection de nos ouvrages à travers La Réunion, classés par catégorie
        (charpente bois, aménagements bois, menuiserie bois).
      </p>
    </header>
    <main>
      <p><a href="/prestations">Découvrir nos prestations</a> · <a href="/contact">Demander un devis gratuit</a></p>
      ${CONTACT_BLOCK}
      ${NAV}
    </main>`,
  contact: `
    <header>
      <h1>Demandez votre devis gratuit</h1>
      <p>
        Nous étudions chaque demande de charpente, de menuiserie et d'aménagement bois,
        depuis Saint-Paul et sur toute l'île de La Réunion. Devis gratuit et détaillé.
      </p>
    </header>
    <main>
      ${CONTACT_BLOCK}
      <p><a href="https://g.page/r/CTTLkbcYYtGpEBI">Voir MTC RUN CONSTRUCTION sur Google Maps</a></p>
      ${NAV}
    </main>`,
  'mentions-legales': `
    <header>
      <h1>Mentions légales</h1>
    </header>
    <main>
      <h2>Éditeur du site</h2>
      <p>
        MTC RUN CONSTRUCTION, société à responsabilité limitée à associé unique, capital social : 100 euros.<br />
        Siège social : 45 Allée des Basilics, Bois Rouge, 97460 Saint-Paul, La Réunion.<br />
        RCS Saint-Denis de La Réunion : 102 363 439 — SIRET : 10236343900013.<br />
        Gérant et directeur de la publication : Sébastien Boistel.<br />
        E-mail : mtcrunconstruction@gmail.com — Téléphone : 0692 59 65 20.
      </p>
      <h2>Hébergeur</h2>
      <p>Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre (hostinger.fr).</p>
      ${NAV}
    </main>`,
  '404': `
    <main>
      <h1>Page introuvable</h1>
      <p>La page que vous recherchez n'existe pas ou a été déplacée.</p>
      ${NAV}
    </main>`,
};

function breadcrumb(page: Page): string {
  const seo = PAGE_SEO[page];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: PAGE_SEO.accueil.breadcrumb, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: seo.breadcrumb, item: `${SITE_URL}${seo.path}` },
    ],
  };
  return `  <script type="application/ld+json">${JSON.stringify(data)}</script>\n`;
}

function replaceOnce(html: string, re: RegExp, value: string, label: string): string {
  if (!re.test(html)) throw new Error(`Balise introuvable dans index.html : ${label}`);
  return html.replace(re, value);
}

function render(page: Page): string {
  const seo = PAGE_SEO[page];
  const url = `${SITE_URL}${seo.path}`;
  let html = template;
  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`, 'title');
  html = replaceOnce(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(seo.description)}" />`, 'description');
  html = replaceOnce(html, /<meta property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${esc(seo.title)}" />`, 'og:title');
  html = replaceOnce(html, /<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${esc(seo.description)}" />`, 'og:description');
  html = replaceOnce(html, /<meta name="twitter:title"[\s\S]*?\/>/, `<meta name="twitter:title" content="${esc(seo.title)}" />`, 'twitter:title');
  html = replaceOnce(html, /<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${esc(seo.description)}" />`, 'twitter:description');

  if (seo.indexable) {
    html = replaceOnce(html, /<link rel="canonical"[^>]*\/>/, `<link rel="canonical" href="${url}" />`, 'canonical');
    html = replaceOnce(html, /<meta property="og:url"[^>]*\/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
    html = html.replace('</head>', `${breadcrumb(page)}</head>`);
  } else {
    html = replaceOnce(html, /\s*<link rel="canonical"[^>]*\/>/, '', 'canonical');
    html = replaceOnce(html, /\s*<meta property="og:url"[^>]*\/>/, '', 'og:url');
    html = replaceOnce(html, /<meta name="robots"[^>]*\/>/, '<meta name="robots" content="noindex, follow" />', 'robots');
  }

  const fallback = FALLBACK[page];
  if (fallback) {
    // Remplace tout le contenu de repli de l'accueil par celui de la page
    html = replaceOnce(html, /<div id="root">[\s\S]*<\/body>/, `<div id="root">${fallback}\n  </div>\n</body>`, 'div#root');
  }
  return html;
}

const PAGES: { page: Page; file: string }[] = [
  { page: 'prestations', file: 'prestations.html' },
  { page: 'galerie', file: 'galerie.html' },
  { page: 'contact', file: 'contact.html' },
  { page: 'mentions-legales', file: 'mentions-legales.html' },
  { page: '404', file: '404.html' },
];

for (const { page, file } of PAGES) {
  writeFileSync(join(outDir, file), render(page));
  console.log(`prérendu : ${join(outDir, file)} — ${PAGE_SEO[page].title}`);
}
console.log(`${SITE_NAME} : ${PAGES.length} pages prérendues.`);
