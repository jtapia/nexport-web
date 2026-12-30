// next/image does NOT apply next.config's basePath to a static-export `src`
// for files in public/ (only _next/* chunks get assetPrefix). The site is
// served under /nexport, so a bare "/app-icon.webp" resolves to the apex
// and 404s. Prefix public asset paths with this helper instead.
export const BASE_PATH = "/nexport";

export const asset = (path: string) => `${BASE_PATH}${path}`;
