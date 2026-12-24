// Usage: npm run new "My post title"
import { existsSync, writeFileSync } from 'node:fs';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Give the post a title:  npm run new "My post title"');
  process.exit(1);
}
const slug = title.toLowerCase().normalize('NFKD').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) {
  console.error('That title has no letters or numbers to make a web address from.');
  process.exit(1);
}
const file = new URL(`../src/content/writing/${slug}.md`, import.meta.url);
if (existsSync(file)) {
  console.error(`src/content/writing/${slug}.md already exists.`);
  process.exit(1);
}
const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
writeFileSync(file, `---
title: ${JSON.stringify(title)}
description: "One sentence on what this post says."
date: ${date}
status: projecting   # projecting, linking or sent
draft: true          # change to false to publish
---

Start here.
`);
console.log(`Created src/content/writing/${slug}.md`);
