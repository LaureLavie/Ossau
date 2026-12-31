/** Préfixe les fichiers de `public/` quand le site est publié dans un sous-dossier (GitHub Pages). */
export const asset = (path: string) => (path.startsWith('/') ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}` : path);
