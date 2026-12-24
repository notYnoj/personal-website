# Personal site

Built with [Astro](https://astro.build). Hosted free on GitHub Pages.

## Write a post

```bash
npm run new "My post title"
```

That creates a Markdown file in `src/content/writing/`. Write in it, set `draft: false`, then commit and push. Drafts show up while you run the site locally and never go live, though their text is readable in the repo if the repo is public.

`status` tells readers how sure you are:

| status | shows as | means |
|---|---|---|
| `projecting` | Projecting | Early thoughts |
| `linking` | Linking it | Mostly holds together |
| `sent` | Sent | You'd defend it |

## Change the personal bits

Your name, intro, about text, links, climbing facts and projects are all in `src/site.config.ts`. Anything left as `''` stays hidden.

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
