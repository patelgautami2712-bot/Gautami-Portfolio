import type { RoutePath } from '../data/portfolio';

export const GA_MEASUREMENT_ID = 'G-NP7FQX4KRV';
export const SITE_URL = 'https://gauttmee.com';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Gautami Patel Portfolio',
  '/experiments': 'Experiments | Gautami Patel Portfolio',
  '/about': 'About | Gautami Patel Portfolio',
  '/case-studies/bringing-clarity-to-construction': 'KURO Case Study | Gautami Patel Portfolio',
  '/case-studies/a-smarter-way-to-navigate-bus-travel': 'EaseBus Case Study | Gautami Patel Portfolio',
  '/case-studies/making-upi-spending-easier-to-track': 'CIFER Case Study | Gautami Patel Portfolio',
};

export function getPageTitle(path: RoutePath): string {
  return ROUTE_TITLES[path] ?? ROUTE_TITLES['/'];
}

export function getCanonicalUrl(path: RoutePath): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function updateHeadSeo(path: RoutePath): void {
  const title = getPageTitle(path);
  const canonicalUrl = getCanonicalUrl(path);

  document.title = title;

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

  const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const twitterTitle = document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute('content', title);
}
