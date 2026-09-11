import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostSummaries } from '../lib/posts';
import { SITE } from '../config/site';

/** RSS 2.0 订阅（SPEC §9.0；@astrojs/rss） */
export async function GET(context: APIContext) {
  const posts = await getPostSummaries();
  return rss({
    title: `${SITE.title} · ${SITE.author}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: posts.map((p) => ({
      title: p.title,
      description: p.description,
      pubDate: p.pubDate,
      link: `/posts/${p.slug}/`,
      categories: [p.category, ...p.tags],
    })),
    customData: `<language>${SITE.lang}</language>`,
  });
}
