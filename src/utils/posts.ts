import { getCollection, type CollectionEntry } from 'astro:content';
import { entryLang, entrySlug, localePath, t, type Lang } from '../i18n';

// Les deux collections de textes : articles de fond et billets de blog.
export type TextCollection = 'articles' | 'blog';

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
	b.data.date.valueOf() - a.data.date.valueOf();

// Textes visibles dans une langue : tous en dev (brouillons compris), seulement les publiés
// en ligne. En anglais, les textes qui n'existent qu'en français sont aussi listés
// (signalés comme tels) : la plupart des textes ne sont pas traduits.
export async function getPosts(collection: TextCollection, lang: Lang = 'fr') {
	const all = await getCollection(collection, visible);
	const inLang = all.filter((post) => entryLang(post.id) === lang);
	if (lang === 'fr') return inLang.sort(newestFirst);
	const translated = new Set(inLang.map((post) => entrySlug(post.id)));
	const frenchOnly = all.filter((post) => entryLang(post.id) === 'fr' && !translated.has(post.id));
	return [...inLang, ...frenchOnly].sort(newestFirst);
}

// Adresse d'un texte : /articles/mon-article/ ou /en/articles/mon-article/
export const postHref = (post: CollectionEntry<TextCollection>) =>
	localePath(entryLang(post.id), `/${post.collection}/${entrySlug(post.id)}/`);

// Projets du portfolio dans une langue, du plus récent au plus ancien.
export async function getProjets(lang: Lang = 'fr') {
	const projets = await getCollection('projets', (p) => visible(p) && entryLang(p.id) === lang);
	return projets.sort(newestFirst);
}

// 2026-12-05 → « 2026 déc. 05 » (fr) ou « 2026 Dec 05 » (en)
export function formatDate(date: Date, lang: Lang = 'fr') {
	const month = date.toLocaleDateString(t(lang).dateLocale, { month: 'short', timeZone: 'UTC' });
	const day = String(date.getUTCDate()).padStart(2, '0');
	return `${date.getUTCFullYear()} ${month} ${day}`;
}
