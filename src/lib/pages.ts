import { pages as names } from '../site.config';
import { url } from './url';

export type PageId = keyof typeof names;

// Each page keeps one colour, on the home page and on the page itself.
const colors: Record<PageId, string> = { resume: 'butter', projects: 'mint', contact: 'pink' };

export const pages = (Object.keys(names) as PageId[]).map((id) => ({
  id,
  href: url(`/${id}/`),
  color: colors[id],
  ...names[id],
}));

export const getPage = (id: PageId) => pages.find((p) => p.id === id)!;
