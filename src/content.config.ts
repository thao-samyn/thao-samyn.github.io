import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Le bloc --- en haut de chaque fichier (le « frontmatter ») doit respecter ce schéma.
const textSchema = z.object({
	title: z.string(),
	description: z.string().optional(),
	date: z.coerce.date(),
	// draft: true → visible avec `npm run dev`, mais jamais publié en ligne.
	draft: z.boolean().default(false),
});

// Articles de fond : chaque fichier .md ou .mdx de src/content/articles/ → /articles/<nom>/
const articles = defineCollection({
	loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
	schema: textSchema,
});

// Billets de blog, plus courts et personnels : src/content/blog/ → /blog/<nom>/
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: textSchema,
});

// Chaque fichier .md ou .mdx de src/content/projets/ devient un projet du portfolio.
// Collection séparée du blog : les projets n'apparaissent jamais dans la liste d'articles.
const projets = defineCollection({
	loader: glob({ base: './src/content/projets', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		lien: z.url().optional(),
		code: z.url().optional(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

export const collections = { articles, blog, projets };
