import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  section?: string;
  keywords?: string[];
  robots?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)?.remove();
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

const DEFAULT_IMAGE = '/src/assets/images/hero_chillcha_lineup_1797389654606.jpg';
const JSONLD_ID = 'chillcha-structured-data';

export function usePageSeo({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
  publishedTime,
  section,
  keywords,
  robots,
  jsonLd,
}: PageSeoOptions) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path === '/' ? '/' : path}`;
    const absoluteImage = image.startsWith('http') ? image : `${origin}${image}`;

    document.title = title;
    upsertCanonical(canonicalUrl);

    upsertMeta('name', 'description', description);
    if (keywords && keywords.length > 0) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    } else {
      removeMeta('name', 'keywords');
    }

    if (robots) {
      upsertMeta('name', 'robots', robots);
    } else {
      removeMeta('name', 'robots');
    }

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', 'CHILLCHA');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    if (type === 'article' && publishedTime) {
      upsertMeta('property', 'article:published_time', publishedTime);
    } else {
      removeMeta('property', 'article:published_time');
    }

    if (type === 'article' && section) {
      upsertMeta('property', 'article:section', section);
    } else {
      removeMeta('property', 'article:section');
    }

    let script = document.getElementById(JSONLD_ID) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = JSONLD_ID;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, image, type, publishedTime, section, keywords, robots, jsonLd]);
}
