import { site } from '../site.config';

const { github, email, linkedin, lesswrong } = site.links;

/** Ways to get in touch. Anything left blank in site.config.ts is skipped. */
export const contact = [
  { label: 'Email', href: email && `mailto:${email}` },
  { label: 'LinkedIn', href: linkedin },
  { label: 'GitHub', href: github },
  { label: 'LessWrong', href: lesswrong },
].filter((c) => c.href);
