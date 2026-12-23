/** Prefix a site-absolute path ("/blog/") with the configured base ("/repo"), if any. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path; // #anchors, mailto:, https:// untouched
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}
