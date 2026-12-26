// The Resume page. Each part below is its own tab, in this order. Projects are in site.config.ts, on their own page.

export interface Entry {
  what: string;
  where?: string;
  when?: string;
  did?: string[];
}

export const resume = {
  name: 'Jonathan Javier Alvarado Carpio',
  school: 'B.S. in AI & Decision-Making and Mathematics (6-\u20604\u00a0+\u00a018) at MIT, expected May 2029.',
};

export const parts: { id: string; name: string; entries: Entry[] }[] = [
  {
    id: 'experience',
    name: 'Experience',
    entries: [
      {
        what: 'Incoming Teaching Assistant, AMP',
        where: 'Jane Street',
        when: 'Summer 2027',
        did: ['Personally invited by Jane Street to return as an instructor at its Academy of Math and Programming.'],
      },
      {
        what: 'Machine Learning Researcher (UROP)',
        where: 'MIT CSAIL, FutureTech Lab',
        when: 'Fall 2026',
        did: [
          'Built <a href="https://github.com/notYnoj/algowiki_rag">algowiki_rag</a>, an agentic RAG pipeline (NVIDIA Nemotron) that flags new complexity bounds for human review.',
          'Building GraphSAGE models (PyTorch Geometric) to forecast algorithm improvements.',
        ],
      },
      {
        what: 'Data Research Assistant',
        where: 'University of Illinois Chicago, Mankad Group',
        when: 'Summer 2025 to Winter 2026',
        did: [
          'Looked for patterns in crystal structures that backed up the group’s hypothesis about anagostic interactions.',
          'Built a Python pipeline to clean and visualize 1,000+ structures from the Cambridge Structural Database.',
        ],
      },
      {
        what: 'Synthetic Chemistry Research Assistant',
        where: 'University of Chicago, Rawal Group',
        when: 'Summer 2025 to Winter 2026',
        did: ['Synthesized bismuth-based catalysts and tested how well they work.'],
      },
    ],
  },
  {
    id: 'awards',
    name: 'Awards',
    entries: [
      { what: '1st Place, Jump Trading Cambridge Trading Invitational', when: 'Nov 2026' },
      { what: '1st Place, Jane Street Trading Competition', when: 'Summer 2026' },
      {
        what: 'Competitive programming',
        when: 'Fall 2025 to now',
        did: ['Codeforces Expert (1682, Ynoj); USACO Gold.'],
      },
    ],
  },
  {
    id: 'programs',
    name: 'Programs',
    entries: [
      {
        what: 'FOCUS, Incoming Participant',
        where: 'Jane Street',
        when: 'Jan 2027',
        did: ['1 of 60 selected for Jane Street’s FOCUS program.'],
      },
      {
        what: 'AI Safety Fundamentals (AISF) Fellowship',
        where: 'MIT AI Alignment (MAIA)',
        when: 'Fall 2026',
        did: ['Completed an eight-week fellowship on RLHF, scalable oversight, interpretability and evals.'],
      },
      {
        what: 'Academy of Math and Programming (AMP)',
        where: 'Jane Street',
        when: 'Summer 2026',
        did: ['200+ hours of combinatorics, probability and CS; built an entropy-based Wordle solver and an expected-value Camel Up bot.'],
      },
    ],
  },
  {
    id: 'leadership',
    name: 'Leadership',
    entries: [
      {
        what: 'Corporate Relations Chair',
        where: 'MIT Poker Club',
        when: 'Fall 2026 to now',
        did: ['Manage 10+ sponsor firms; help run tournaments and workshops for 100+ members.'],
      },
      {
        what: 'Member',
        where: 'MIT AI Alignment (MAIA)',
        when: 'Winter 2026 to now',
        did: ['Participate in discussions on AI alignment research and safety.'],
      },
      {
        what: 'Software Executive',
        where: 'MIT Informatics Tournament (M(IT)²)',
        when: 'Fall 2026 to now',
        did: ['Built a judging backend for 900+ contestants in 12+ countries; added Prometheus/Grafana monitoring.'],
      },
      {
        what: 'Software Executive',
        where: 'Undergraduate Math Association (UMA)',
        when: 'Fall 2026 to now',
        did: ['Work on the software behind MIT’s community of math undergrads.'],
      },
      {
        what: 'Member',
        where: 'MIT Latino Cultural Club',
        when: 'Fall 2026 to now',
        did: ['Part of a community that celebrates Latino culture on campus.'],
      },
      {
        what: 'Member',
        where: 'MIT First-Generation, Low-Income (FLI)',
        when: 'Fall 2026 to now',
        did: ['Part of a community for first-generation and low-income students.'],
      },
    ],
  },
  {
    id: 'skills',
    name: 'Skills',
    entries: [
      { what: 'Languages', did: ['C++, Python, CUDA, TypeScript, Java'] },
      {
        what: 'Tools',
        did: ['Node.js, Express, MongoDB, PostgreSQL, Prometheus, Grafana, k6, Git, PyTorch, Nsight, OpenCV, pandas'],
      },
      {
        what: 'Coursework',
        did: ['Math for CS, Algorithms, Intro to Machine Learning, Probability and Random Variables, Linear Algebra'],
      },
    ],
  },
];
