# Personal site

Built with [Astro](https://astro.build). Hosted free on GitHub Pages.

## Write a post

```bash
npm run new "My post title"
```

That creates a Markdown file in `src/content/writing/`. Write in it, pick its `section`, set `draft: false`, then commit and push. Drafts show up while you run the site locally and never go live, though their text is readable in the repo if the repo is public.

For a research paper, add a `paper:` block at the top of the file. [cyclen-catalysts.md](src/content/writing/cyclen-catalysts.md) shows every field, plus how to lay out figures, tables and references. If a running site doesn't pick up a new field, restart `npm run dev`.

`section` is where it goes in the blog: `asi`, `papers` or `updates`. To rename, add or remove sections, edit `blog` in `src/site.config.ts`.

ASI posts can also have a `tag`: `formal` or `casual`. The post then shows up on that tab of the ASI page as well as under All. Tags are set in the same place as the sections.

`credits` is an optional list under a post's title, like who wrote it. [rethinking-training.md](src/content/writing/rethinking-training.md) shows that, numbered headings and captioned charts.

`status` tells readers how sure you are. Delete the line on posts where that makes no sense:

| status | shows as | means |
|---|---|---|
| `early` | Early thoughts | Parts are probably wrong |
| `mostly` | Mostly holds up | Not tested hard yet |
| `sure` | Pretty sure | You'd defend it |

## Change the personal bits

Your name, intro, contact links, blog sections, page names and projects are all in `src/site.config.ts`. Links left as `''` stay hidden.

Your resume is in `src/resume.ts`. Each part there is a tab on the Resume page, which links to Projects instead of repeating them.

The centrifuge's pictures and captions are in `src/pages/projects/centrifuge.astro`.

The home page has a panel for each main page, plus one for the blog. The blog has its own colours and its own menu.

## Work on it from any computer

You need [Node](https://nodejs.org) 22.12 or newer and [Git](https://git-scm.com). The first time:

```bash
git clone https://github.com/notYnoj/personal-website.git
cd personal-website
npm install
```

Then run it, and open the link it prints:

```bash
npm run dev
```

Run `git pull` before you start and push when you finish, so your computers stay in step:

```bash
git add -A
git commit -m "What I changed"
git push
```

## Put it online

1. On the free GitHub plan the repo has to be public: Settings > General > Danger Zone > Change visibility.
2. In Settings > Pages, set Source to **GitHub Actions**.
3. In the Actions tab, open **Deploy to GitHub Pages** and click **Run workflow**.

The site will be at https://notynoj.github.io/personal-website/, and every push to `main` after that updates it.
