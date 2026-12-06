import { getCollection } from 'astro:content';

// Les deux collections de textes : articles de fond et billets de blog.
export type TextCollection = 'articles' | 'blog';

// Textes visibles : tous en dev (brouillons compris), seulement les publiés en ligne.
export async function getPosts(collection: TextCollection) {
	const posts = await getCollection(collection, ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Projets du portfolio, du plus récent au plus ancien (même règle pour les brouillons).
export async function getProjets() {
	const projets = await getCollection('projets', ({ data }) => import.meta.env.DEV || !data.draft);
	return projets.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// 2026-12-05 → « 2026 déc. 05 »
export function formatDate(date: Date) {
	const month = date.toLocaleDateString('fr-FR', { month: 'short', timeZone: 'UTC' });
	const day = String(date.getUTCDate()).padStart(2, '0');
	return `${date.getUTCFullYear()} ${month} ${day}`;
}
