// Langues du site : le français à la racine (/), l'anglais sous /en/.
export type Lang = 'fr' | 'en';

// Textes de l'interface (menus, titres de sections, boutons…) dans chaque langue.
// Les textes longs (présentation, parcours, compétences, projets) sont des fichiers
// Markdown : intro.md / intro.en.md, etc.
const UI = {
	fr: {
		siteDescription: 'Le site de',
		navArticles: 'Articles',
		navBlog: 'Blog',
		navPortfolio: 'Portfolio',
		themeDark: 'Mode sombre',
		themeLight: 'Mode clair',
		switchLabel: 'EN',
		switchTitle: 'Read in English',
		profiles: 'Mes profils',
		parcours: 'Parcours',
		latestProject: 'Dernier projet',
		seeAll: 'Tout voir →',
		findMe: 'Me retrouver',
		portraitOf: 'Portrait de',
		nothingYet: 'Rien pour le moment.',
		draft: 'brouillon',
		inOtherLang: 'en anglais',
		skills: 'Compétences',
		projects: 'Projets',
		noProjects: 'Aucun projet pour le moment.',
		viewProject: 'Voir le projet',
		sourceCode: 'Code source',
		portfolioDescription: 'Les projets de',
		articlesDescription: 'Les articles de',
		blogDescription: 'Le blog de',
		backArticles: 'Tous les articles',
		backBlog: 'Tout le blog',
		dateLocale: 'fr-FR',
	},
	en: {
		siteDescription: 'The website of',
		navArticles: 'Articles',
		navBlog: 'Blog',
		navPortfolio: 'Portfolio',
		themeDark: 'Dark mode',
		themeLight: 'Light mode',
		switchLabel: 'FR',
		switchTitle: 'Lire en français',
		profiles: 'My profiles',
		parcours: 'Experience',
		latestProject: 'Latest project',
		seeAll: 'See all →',
		findMe: 'Find me',
		portraitOf: 'Portrait of',
		nothingYet: 'Nothing yet.',
		draft: 'draft',
		inOtherLang: 'in French',
		skills: 'Skills',
		projects: 'Projects',
		noProjects: 'No projects yet.',
		viewProject: 'View project',
		sourceCode: 'Source code',
		portfolioDescription: 'Projects by',
		articlesDescription: 'Articles by',
		blogDescription: 'The blog of',
		backArticles: 'All articles',
		backBlog: 'All blog posts',
		dateLocale: 'en-GB',
	},
} as const;

export const t = (lang: Lang) => UI[lang];

export const otherLang = (lang: Lang): Lang => (lang === 'fr' ? 'en' : 'fr');

// Chemin d'une page dans une langue : localePath('en', '/portfolio/') → '/en/portfolio/'
export const localePath = (lang: Lang, path: string) => (lang === 'fr' ? path : `/en${path}`);

// Même page dans l'autre langue : '/portfolio/' ↔ '/en/portfolio/'
export function switchPath(pathname: string): string {
	if (pathname === '/en' || pathname.startsWith('/en/')) return pathname.slice(3) || '/';
	return `/en${pathname}`;
}

// Contenus traduits : la version anglaise d'un fichier est rangée dans un sous-dossier en/
// (ex. projets/EDR.md → projets/en/EDR.md). Son id commence alors par « en/ ».
export const entryLang = (id: string): Lang => (id.startsWith('en/') ? 'en' : 'fr');
// Identifiant sans la langue, commun aux deux versions : 'en/edr' → 'edr'
export const entrySlug = (id: string) => id.replace(/^en\//, '');
