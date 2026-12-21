import { SITE_URL } from '@/lib/seo';

// Update this when page content changes; a build date would tell crawlers
// every page changed on every deploy.
// Static export: generated once at build time on Cloudflare Pages.
export const dynamic = 'force-static';

const LAST_UPDATED = '2026-12-19';

const pages = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  { path: '/vacation-classes', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/summer-classes-fees-and-dates', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/summer-ai-and-robotics-classes', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/admissions', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/academics', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/courses', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/admission-faqs', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/about-us', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/gallery', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
];

export default function sitemap() {
  return pages.map((page) => ({
    url: page.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`,
    lastModified: LAST_UPDATED,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
