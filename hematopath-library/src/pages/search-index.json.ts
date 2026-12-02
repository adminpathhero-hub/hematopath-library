import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

/**
 * Build-time search index. Static, so search costs nothing at runtime.
 * If the library grows past a few hundred entries, swap this for a hosted
 * search index rather than shipping a large JSON file to the browser.
 */
export const GET: APIRoute = async () => {
  const [cases, atlas, reviews] = await Promise.all([
    getCollection('cases'),
    getCollection('atlas'),
    getCollection('reviews'),
  ]);

  const strip = (body = '') =>
    body
      .replace(/^---[\s\S]*?---/, '')
      .replace(/[#>*_`\[\]()!-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const items = [
    ...cases.map((e) => ({ type: 'Case', url: `/cases/${e.id}/`, ...e.data, body: strip(e.body) })),
    ...atlas.map((e) => ({ type: 'Atlas', url: `/atlas/${e.id}/`, ...e.data, body: strip(e.body) })),
    ...reviews.map((e) => ({ type: 'Review', url: `/reviews/${e.id}/`, ...e.data, body: strip(e.body) })),
  ].map(({ title, summary, category, tags, type, url, body }) => ({
    title,
    summary,
    category,
    tags,
    type,
    url,
    body: body.slice(0, 1200),
  }));

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  });
};
