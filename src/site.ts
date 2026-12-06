// Informations du site, utilisées dans l'en-tête, le pied de page et l'accueil.
export const SITE = {
	name: 'Raphaël-Thao SAMYN',
	// Liens vers mes profils. Un lien laissé vide ('') n'est pas affiché.
	liens: [
		{ label: 'GitHub', href: 'https://github.com/thao-samyn' },
		{ label: 'LinkedIn', href: '' }, // ← mettre l'URL de ton profil LinkedIn
	].filter((lien) => lien.href !== ''),
};
