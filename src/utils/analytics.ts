import type { RoutePath } from '../data/portfolio';

export const GA_MEASUREMENT_ID = 'G-NP7FQX4KRV';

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
