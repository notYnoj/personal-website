// Everything personal lives here. Leave a field as '' and it stays off the site.

export const site = {
  name: 'Jonathan Alvarado',
  title: 'Jonathan Alvarado',
  description: "My personal website that I'll upload blogs to sometimes.",
  intro: "My personal website that I'll upload blogs to sometimes.",

  links: {
    github: 'https://github.com/notYnoj',
    email: 'avocado@mit.edu',
    linkedin: 'https://linkedin.com/in/avocadoatmitedu',
    lesswrong: '',
  },
};

interface Section {
  name: string;
  /** Spells the name out. */
  title?: string;
  /** Says plainly what it is, if the name and title don't. */
  kind?: string;
  about?: string;
  /** Posts here can carry one of these tags. Each tag gets a page, next to the one with everything. */
  tags?: Record<string, string>;
}

// The blog, which stands apart from the rest of the site. Each section is a slice of the avocado and has its own page,
// in this order. The first one gets the pit.
export const blog = {
  name: 'Blog',
  intro: 'AI safety research, papers and updates.',
  sections: {
    asi: {
      name: 'ASI',
      title: "Avocado's Safety Ideas",
      kind: 'AI safety research',
      tags: { formal: 'Formal', casual: 'Casual' },
    },
    papers: {
      name: 'Papers',
      about: 'The formal ones, with authors, figures and references.',
    },
    updates: {
      name: 'Updates',
      title: "What I'm up to",
    },
  } satisfies Record<string, Section>,
};

export type SectionId = keyof typeof blog.sections;
export const getSection = (id: SectionId): Section => blog.sections[id];

// The main pages, in the order they appear on the home page and in the top menu. `about` goes under the name
// on the home page. The resume's words are in resume.ts.
export const pages = {
  resume: { name: 'Resume', about: 'School, research, awards' },
  projects: { name: 'Projects', about: "Things I've built" },
  contact: { name: 'Contact', about: 'Email, LinkedIn, GitHub' },
};

// The first one gets the big card. `href` is where the card goes: a GitHub repo, or a page of its own like the centrifuge's.
export type ArtKind = 'graph' | 'letters' | 'weights' | 'centrifuge' | 'search';

export const projects: {
  title: string;
  href: string;
  made: string;
  when?: string;
  art: ArtKind;
  text: string;
}[] = [
  {
    title: 'cudagrad',
    href: 'https://github.com/notYnoj/cudagrad',
    made: 'C++20, CUDA, Nsight',
    when: 'Summer 2026',
    art: 'graph',
    text: "An autograd engine where every forward and backward pass is a CUDA kernel I wrote by hand. It matches PyTorch to 2e-6 and cut EMNIST epochs from about 630 s to 2.5 s. It trains a CNN 3.35× slower per epoch than PyTorch, and the README tracks down where that time goes.",
  },
  {
    title: 'WordHunt AI',
    href: 'https://github.com/notYnoj/WordHunt-AI',
    made: 'C++, Objective-C, OpenCV',
    when: 'Spring to Summer 2026',
    art: 'letters',
    text: 'A bot that plays Word Hunt for you. It reads the board with a CNN I trained from scratch, no ML framework (96% letter accuracy). A multithreaded search over a double-array trie finds every word in under 50 ms, then the bot traces them itself.',
  },
  {
    title: 'Weight-space compression',
    href: 'https://github.com/notYnoj/emnist-CNN-weight-space-programming',
    made: 'Python',
    art: 'weights',
    text: "I had a coding agent shrink WordHunt AI's CNN with no retraining allowed. It cut 28.52% of the parameters for 0.29 points of accuracy.",
  },
  {
    title: 'Centrifuge',
    href: '/projects/centrifuge/',
    made: 'Arduino, C++, 3D printing',
    when: 'Summer to Winter 2025',
    art: 'centrifuge',
    text: 'A working centrifuge for under $30, with a circuit I designed and parts I 3D printed. It measures its own speed and corrects it. Pictures inside.',
  },
  {
    title: 'Scaffold',
    href: 'https://github.com/notYnoj/scaffold',
    made: 'Agentic AI, MongoDB',
    when: 'Sep 2026',
    art: 'search',
    text: 'An AI coding tutor from HackMIT 2026. I built its retrieval and diagnostic system with MongoDB Atlas Vector Search.',
  },
];
