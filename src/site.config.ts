// Everything personal lives here. Leave a field as '' and it stays off the site.

export const site = {
  name: 'Ynoj',
  title: 'Ynoj',
  description: 'Neural nets from scratch, notes on AI safety, and rock climbing.',
  intro: 'I build neural nets from scratch, write about AI safety, and climb rocks.',

  about: [
    "I learn things by building them the hard way. So far that means an autograd engine in raw CUDA, a CNN in plain C++, and a lot of Codeforces problems.",
    "Lately I've been getting into AI safety. This site is where I work through it in public, including the parts I'm still confused about.",
    "Away from the keyboard, I climb.",
  ],

  links: {
    github: 'https://github.com/notYnoj',
    email: '',
    linkedin: '',
    lesswrong: '',
  },

  // Shown as route tags in the About section once filled in.
  climbing: {
    'Home gym': '',
    'Favorite style': '',
    'Hardest send': '',
    'Current project': '',
  } as Record<string, string>,
};

export type ArtKind = 'graph' | 'letters' | 'weights' | 'layers';

export const projects: {
  title: string;
  href: string;
  made: string;
  art: ArtKind;
  text: string;
}[] = [
  {
    title: 'cudagrad',
    href: 'https://github.com/notYnoj/cudagrad',
    made: 'C++, CUDA',
    art: 'graph',
    text: "An autograd engine where every forward and backward pass is a CUDA kernel I wrote by hand. It trains a CNN 3.35× slower per epoch than PyTorch, and the README tracks down where that time goes.",
  },
  {
    title: 'WordHunt AI',
    href: 'https://github.com/notYnoj/WordHunt-AI',
    made: 'C++, Objective-C',
    art: 'letters',
    text: 'A bot that plays Word Hunt for you. It reads the board with a CNN built without any ML framework, then traces the words itself.',
  },
  {
    title: 'Weight-space compression',
    href: 'https://github.com/notYnoj/emnist-CNN-weight-space-programming',
    made: 'Python',
    art: 'weights',
    text: "I had a coding agent shrink WordHunt AI's CNN with no retraining allowed. It cut 28.52% of the parameters for 0.29 points of accuracy.",
  },
  {
    title: 'Neural net from scratch, with memes',
    href: 'https://github.com/notYnoj/splash-CNN-from-scratch',
    made: 'Python',
    art: 'layers',
    text: 'A lab for a Splash class. Students write LeNet-5 in pure Python, then train it to tell memes apart.',
  },
];
