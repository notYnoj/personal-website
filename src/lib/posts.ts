import { getCollection, type CollectionEntry } from 'astro:content';
import { blog, getSection, type SectionId } from '../site.config';
import { url } from './url';

export type Post = CollectionEntry<'writing'>;

/** Newest first. Drafts appear only while running `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The blog's sections with their posts. */
export async function getSections() {
  const posts = await getPosts();
  return (Object.keys(blog.sections) as SectionId[]).map((id) => ({
    id,
    href: url(`/writing/${id}/`),
    ...getSection(id),
    posts: posts.filter((p) => p.data.section === id),
  }));
}

export const statuses = {
  early: { label: 'Early thoughts', meaning: 'I expect parts of this are wrong.' },
  mostly: { label: 'Mostly holds up', meaning: "I haven't tested it hard yet." },
  sure: { label: 'Pretty sure', meaning: "I'd defend this. Tell me if you find a hole." },
} as const;

/** Ties a title in a list to the same title on its post, so the browser can slide one into the other. */
export const slide = (post: Post) => `view-transition-name: post-${post.id.replace(/\W/g, '-')}`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
