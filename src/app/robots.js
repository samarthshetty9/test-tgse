import { SITE_URL } from '@/lib/seo';

// Every crawler is welcome, including the ones assistants use to find and
// quote pages: GPTBot and OAI-SearchBot (OpenAI), ClaudeBot (Anthropic),
// PerplexityBot, Google-Extended (Gemini) and Applebot-Extended. Nothing here
// sets nosnippet or max-snippet, so answers and snippets stay allowed.
// Static export: this route is generated at build time on Cloudflare Pages.
export const dynamic = 'force-static';

const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/' })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
