// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 配置基线见 docs/SPEC.md §4.3 / §10.4
export default defineConfig({
  // Q9：真实部署域名（Cloudflare Pages 免费子域名，2026-09-10 已替换占位）
  // sitemap / RSS / canonical / OG / robots.txt 全部随此 site 派生
  site: 'https://my-blog-8j6.pages.dev',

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
