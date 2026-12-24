import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// GitHub Pages serves a normal repo from /<repo-name>/, so builds on GitHub pick that up here.
// On your own computer the site stays at http://localhost:4321/.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';

export default defineConfig({
  site: 'https://notynoj.github.io',
  base: repo && !repo.endsWith('.github.io') ? `/${repo}` : '/',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: { theme: 'github-light', wrap: false },
  },
});
