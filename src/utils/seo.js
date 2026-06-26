/**
 * seo.js — Utilities for SEO meta tag injection and JSON-LD schema.
 */

/**
 * Inject / update <meta> and <title> tags in <head>.
 * @param {{ title, description, url, image }} options
 */
export function updateSeoMeta({ title, description, url, image } = {}) {
  if (title)       document.title = title;

  const setMeta = (name, content, prop = false) => {
    const attr = prop ? 'property' : 'name';
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  if (description) {
    setMeta('description', description);
    setMeta('og:description', description, true);
    setMeta('twitter:description', description);
  }
  if (title) {
    setMeta('og:title', title, true);
    setMeta('twitter:title', title);
  }
  if (url)   setMeta('og:url', url, true);
  if (image) {
    setMeta('og:image', image, true);
    setMeta('twitter:image', image);
  }
}

/**
 * Inject Organization JSON-LD structured data.
 */
export function injectOrganizationSchema() {
  const schema = {
    '@context':   'https://schema.org',
    '@type':      'Organization',
    name:         'NextGen AI Platform',
    url:          'https://nextgen-ai.io',
    logo:         'https://nextgen-ai.io/logo.png',
    description:  'Enterprise AI infrastructure for autonomous agents, workflow automation, and intelligent analytics.',
    sameAs: [
      'https://twitter.com/nextgenai',
      'https://linkedin.com/company/nextgenai',
      'https://github.com/nextgenai',
    ],
    contactPoint: {
      '@type':       'ContactPoint',
      contactType:   'customer support',
      email:         'support@nextgen-ai.io',
      availableLanguage: 'English',
    },
  };

  let el = document.getElementById('org-schema');
  if (!el) {
    el = document.createElement('script');
    el.id   = 'org-schema';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schema);
}

/**
 * Inject SoftwareApplication JSON-LD structured data.
 */
export function injectSoftwareSchema() {
  const schema = {
    '@context':         'https://schema.org',
    '@type':            'SoftwareApplication',
    name:               'NextGen AI Platform',
    applicationCategory:'BusinessApplication',
    operatingSystem:    'Web',
    offers: {
      '@type':    'Offer',
      price:      '29',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type':       'AggregateRating',
      ratingValue:   '4.9',
      reviewCount:   '1248',
    },
  };

  let el = document.getElementById('sw-schema');
  if (!el) {
    el = document.createElement('script');
    el.id   = 'sw-schema';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schema);
}
