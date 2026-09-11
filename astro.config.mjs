// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// 配置基线见 docs/SPEC.md §4.3 / §10.4
export default defineConfig({
  // Q9：域名先用 Cloudflare Pages 免费子域名占位（部署自动生成 xxx.pages.dev）；
  // 部署后把此处与 src/config/site.ts 的 SITE.url 一起替换为真实地址
  site: 'https://xxx.pages.dev',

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
