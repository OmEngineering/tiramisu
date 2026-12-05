/**
 * Prefix a public-folder path with the deployed base path.
 * Needed on GitHub Pages project sites (https://user.github.io/repo/), where
 * root-absolute paths like "/images/x.jpg" would 404.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
