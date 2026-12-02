// Prefixes a path inside /public with the site base (needed for GitHub Pages).
// External URLs (http, mailto, #anchors) are returned unchanged.
export function withBase(path: string): string {
  if (/^([a-z]+:|#|\/\/)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}
