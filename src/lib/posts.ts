import { getCollection } from 'astro:content';

/** Newest first. Drafts appear only while running `npm run dev`. */
export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const statuses = {
  projecting: { level: 1, label: 'Projecting', meaning: 'Early thoughts. I expect parts of this are wrong.' },
  linking: { level: 2, label: 'Linking it', meaning: "The pieces mostly hold together, but I haven't tested them hard." },
  sent: { level: 3, label: 'Sent', meaning: "I'd defend this. Tell me if you find a hole." },
} as const;

export type Status = keyof typeof statuses;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
