import type { APIContext } from 'astro';
import { SITE } from '../config/site';

/** robots.txt（SPEC §9.0）：随 site 配置自动同步 sitemap 地址，避免手写占位域 */
export async function GET(context: APIContext) {
  const base = (context.site ?? SITE.url).toString().replace(/\/$/, '');
  const body = `User-agent: *
Allow: /

# 站内搜索索引（pagefind）与字体等静态资源无需索引
Disallow: /pagefind/

Sitemap: ${base}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
