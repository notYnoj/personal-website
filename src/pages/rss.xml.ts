import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { blog, site } from '../site.config';
import { getPosts } from '../lib/posts';
import { url } from '../lib/url';

export async function GET(context: APIContext) {
  return rss({
    title: `${site.name}: ${blog.name}`,
    description: blog.intro,
    site: new URL(url('/'), context.site),
    items: (await getPosts()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: [blog.sections[post.data.section].name],
      link: url(`/writing/${post.id}/`),
    })),
  });
}
