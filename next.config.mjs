/* Sur GitHub Pages, le site est exporté en fichiers statiques sous /<nom-du-dépôt>. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = basePath ? { output: 'export', basePath, trailingSlash: true } : {};
export default nextConfig;
