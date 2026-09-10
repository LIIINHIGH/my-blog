// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 配置基线见 docs/SPEC.md §4.3 / §10.4
export default defineConfig({
  // TODO(Q9 · docs/SPEC.md §12)：站点正式域名确定后替换；sitemap/RSS 依赖此值
  site: 'https://example.com',

  // 全站 URL 统一带尾斜杠，canonical / sitemap / RSS 保持一致
  trailingSlash: 'always',

  integrations: [mdx(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    shikiConfig: {
      // 双主题：随 [data-theme] 切换（阶段 4 接入样式映射）
      themes: { light: 'github-light', dark: 'github-dark-default' },
      defaultColor: 'dark',
      wrap: false,
    },
  },

  build: {
    inlineStylesheets: 'auto',
  },

  devToolbar: { enabled: false },
});
