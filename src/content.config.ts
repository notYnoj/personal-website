import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { blog, getSection, type SectionId } from './site.config';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Which part of the blog it belongs to. The sections are listed in site.config.ts. */
    section: z.enum(Object.keys(blog.sections) as [SectionId, ...SectionId[]]),
    /** One of the section's tags, like casual. Only sections that list tags in site.config.ts have them. */
    tag: z.string().optional(),
    /** How sure you are: early, mostly or sure. Leave it out where that makes no sense. */
    status: z.enum(['early', 'mostly', 'sure']).optional(),
    draft: z.boolean().default(false),
    /** Who did what, shown under the title. `href` can be a link or a mailto. */
    credits: z.array(z.object({ role: z.string(), name: z.string(), href: z.string().optional() })).optional(),
    /** Fill this in for a research paper. It gets authors and results in place of the status, and shows only its year. */
    paper: z
      .object({
        /** `at` counts from 1 through `places`. */
        authors: z.array(z.object({ name: z.string(), at: z.number() })),
        places: z.array(z.string()),
        /** Where it stands, like "Manuscript draft" or the journal's name. */
        stage: z.string(),
        /** The main finding, drawn as bars out of 100. */
        result: z
          .object({
            title: z.string(),
            note: z.string(),
            bars: z.array(z.object({ label: z.string(), value: z.number() })),
          })
          .optional(),
      })
      .optional(),
  })
    .refine(({ section, tag }) => !tag || tag in (getSection(section).tags ?? {}), {
      path: ['tag'],
      message: 'That section has no such tag. Tags are listed in src/site.config.ts.',
    }),
});

export const collections = { writing };
