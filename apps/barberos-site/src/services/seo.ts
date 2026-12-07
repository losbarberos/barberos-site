import type { AnyRouteMatch } from '@tanstack/react-router';

// Origin of the production site, used for absolute URLs (canonical links, Open Graph, sitemap).
export const SITE_URL = 'https://barberos.fr';

// Netlify serves each pre-rendered page from `<path>/index.html` and redirects `/about` to `/about/`:
// the canonical URL of a page is the one with a trailing slash.
export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path.endsWith('/') ? path : `${path}/`}`;
}

interface PageHeadOptions {
  path: string;
  title: string;
  description: string;
  // Open Graph locale; the `running-course-v1/*` policies are in English.
  locale?: 'fr_FR' | 'en_US';
}

type HeadMeta = NonNullable<AnyRouteMatch['meta']>;
type HeadLinks = NonNullable<AnyRouteMatch['links']>;

// Title, description, canonical link and Open Graph tags of a page, for a route's `head()`.
export function pageHead({ path, title, description, locale = 'fr_FR' }: PageHeadOptions): { meta: HeadMeta; links: HeadLinks } {
  const url = canonicalUrl(path);
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Barberos' },
      { property: 'og:locale', content: locale },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
    ],
    links: [{ rel: 'canonical', href: url }],
  };
}
