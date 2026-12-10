// Référencement : une seule source pour le titre, la description et l'URL de
// chaque page. Utilisé par App.tsx (mise à jour des balises à la navigation)
// et par scripts/prerender.ts (génération d'une page HTML statique par route).
import { Page } from './types';

export const SITE_URL = 'https://mtcrun.re';
export const SITE_NAME = 'MTC RUN CONSTRUCTION';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Nom court affiché dans le fil d'Ariane (BreadcrumbList) */
  breadcrumb: string;
  /** false pour les pages à ne pas indexer (admin, 404) */
  indexable: boolean;
}

export const PAGE_SEO: Record<Page, PageSeo> = {
  accueil: {
    path: '/',
    title: 'Charpentier et menuisier bois à Saint-Paul, La Réunion | MTC RUN',
    description:
      "MTC RUN CONSTRUCTION, artisan du bois à Saint-Paul (La Réunion) : charpente traditionnelle, menuiserie sur mesure, terrasses, varangues et pergolas. Devis gratuit, particuliers et professionnels.",
    breadcrumb: 'Accueil',
    indexable: true,
  },
  prestations: {
    path: '/prestations',
    title: 'Charpente, menuiserie et terrasse bois à La Réunion | MTC RUN',
    description:
      "Charpente traditionnelle, menuiserie bois sur mesure, terrasses, varangues, pergolas et kiosques à La Réunion. Pour les particuliers et les professionnels du bâtiment.",
    breadcrumb: 'Prestations',
    indexable: true,
  },
  galerie: {
    path: '/galerie',
    title: 'Réalisations bois à La Réunion : charpentes, terrasses, kiosques | MTC RUN',
    description:
      "Découvrez les réalisations de MTC RUN CONSTRUCTION à La Réunion : charpentes bois, aménagements extérieurs et menuiseries sur mesure.",
    breadcrumb: 'Réalisations',
    indexable: true,
  },
  contact: {
    path: '/contact',
    title: 'Devis charpente et menuiserie bois à Saint-Paul (974) | MTC RUN',
    description:
      "Demandez votre devis gratuit à MTC RUN CONSTRUCTION, à Saint-Paul : charpente, menuiserie et aménagements bois sur toute l'île de La Réunion. Tél. 0692 59 65 20.",
    breadcrumb: 'Contact',
    indexable: true,
  },
  'mentions-legales': {
    path: '/mentions-legales',
    title: 'Mentions légales | MTC RUN CONSTRUCTION',
    description:
      "Mentions légales du site mtcrun.re : éditeur MTC RUN CONSTRUCTION (Saint-Paul, La Réunion), immatriculation, directeur de la publication et hébergeur.",
    breadcrumb: 'Mentions légales',
    indexable: true,
  },
  admin: {
    path: '/admin',
    title: 'Administration | MTC RUN CONSTRUCTION',
    description: 'Espace d’administration.',
    breadcrumb: 'Administration',
    indexable: false,
  },
  '404': {
    path: '/404',
    title: 'Page introuvable | MTC RUN CONSTRUCTION',
    description: "Cette page n'existe pas. Retrouvez nos prestations de charpente et menuiserie bois à La Réunion.",
    breadcrumb: 'Page introuvable',
    indexable: false,
  },
};

/** Chemin d'URL d'une page (pour les liens <a href>). */
export const pagePath = (page: Page): string => PAGE_SEO[page].path;

/** Page correspondant à un chemin d'URL (insensible à la casse et au / final). */
export function pageFromPath(pathname: string): Page {
  const p = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (p === '/' || p === '/index.html') return 'accueil';
  if (p === '/admin') return 'admin';
  if (p === '/prestations') return 'prestations';
  if (p === '/galerie' || p === '/realisations') return 'galerie';
  if (p === '/contact') return 'contact';
  if (p === '/mentions-legales') return 'mentions-legales';
  return '404';
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Met à jour title, description, canonical, robots, Open Graph et Twitter. */
export function applyPageSeo(page: Page) {
  const seo = PAGE_SEO[page];
  const url = SITE_URL + (seo.path === '/' ? '/' : seo.path);
  document.title = seo.title;
  setMeta('name', 'description', seo.description);
  setMeta('name', 'robots', seo.indexable ? 'index, follow' : 'noindex, follow');
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', url);
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (seo.indexable) {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  } else if (canonical) {
    canonical.remove();
  }
}
