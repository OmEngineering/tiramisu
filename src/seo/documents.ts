import { SEO } from '../config/seo';
import { SITE_CONFIG } from '../config/site';
import { HERO_IMAGE } from '../data/images';
import { PRODUCTS } from '../data/products';
import { imageWidths } from '../utils/imageWidths';
import { buildSchemaGraph } from './schema';

/** Pure string builders for everything that lives outside the React tree. */

const escapeAttr = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON for a <script> tag: `<` is escaped so content can never close the tag. */
const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');

/** Everything injected at <!--seo-head--> in index.html */
export function buildHeadHtml(siteUrl: string, base: string): string {
  const url = (path: string) => `${siteUrl}${path}`;
  const ogImage = url(SEO.ogImage.file);

  const heroWidths = imageWidths(HERO_IMAGE.width);
  const heroAvifSrcset = heroWidths
    .map((w) => `${base}images/${HERO_IMAGE.name}-${w}.avif ${w}w`)
    .join(', ');

  const tags = [
    `<title>${escapeAttr(SEO.title)}</title>`,
    `<meta name="description" content="${escapeAttr(SEO.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta name="theme-color" content="${SEO.themeColor}" />`,
    `<link rel="canonical" href="${siteUrl}" />`,

    // Open Graph
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE_CONFIG.brandName)}" />`,
    `<meta property="og:locale" content="${SEO.locale}" />`,
    `<meta property="og:title" content="${escapeAttr(SEO.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(SEO.description)}" />`,
    `<meta property="og:url" content="${siteUrl}" />`,
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="${SEO.ogImage.width}" />`,
    `<meta property="og:image:height" content="${SEO.ogImage.height}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(SEO.ogImage.alt)}" />`,

    // Twitter / X
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(SEO.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(SEO.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(SEO.ogImage.alt)}" />`,

    // Icons + manifest
    `<link rel="icon" href="${base}favicon-32.png" type="image/png" sizes="32x32" />`,
    `<link rel="icon" href="${base}icon-192.png" type="image/png" sizes="192x192" />`,
    `<link rel="apple-touch-icon" href="${base}apple-touch-icon.png" />`,
    `<link rel="manifest" href="${base}site.webmanifest" />`,

    // LCP: start fetching the hero photo before the CSS/JS bundle runs (AVIF-capable browsers only)
    `<link rel="preload" as="image" type="image/avif" imagesrcset="${heroAvifSrcset}" imagesizes="100vw" fetchpriority="high" />`,
  ];

  if (SEO.googleSiteVerification) {
    tags.push(`<meta name="google-site-verification" content="${escapeAttr(SEO.googleSiteVerification)}" />`);
  }

  tags.push(`<script type="application/ld+json">${safeJson(buildSchemaGraph(siteUrl))}</script>`);
  return tags.join('\n    ');
}

export function buildSitemapXml(siteUrl: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const images = [
    `${siteUrl}${SEO.ogImage.file}`,
    ...PRODUCTS.map((p) => `${siteUrl}images/${p.image}.jpg`),
  ];
  const imageXml = images.map((loc) => `    <image:image><image:loc>${loc}</image:loc></image:image>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${imageXml}
  </url>
</urlset>
`;
}

export function buildRobotsTxt(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`;
}

/** GitHub Pages serves 404.html for unknown paths. Kept out of the index. */
export function build404Html(siteUrl: string, base: string): string {
  return `<!doctype html>
<html lang="${SEO.language}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Page not found | ${escapeAttr(SITE_CONFIG.brandName)}</title>
    <link rel="icon" href="${base}favicon-32.png" type="image/png" sizes="32x32" />
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; box-sizing: border-box;
        background: #fff; color: #2a1f1c; font-family: system-ui, sans-serif; text-align: center; }
      h1 { font-family: Georgia, serif; font-weight: 500; font-size: 2rem; margin: 0 0 12px; }
      p { color: #5c4f4a; margin: 0 0 24px; }
      a { display: inline-block; background: #2a1f1c; color: #fff; text-decoration: none; padding: 14px 28px; border-radius: 4px; }
    </style>
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <p>Sorry, we couldn't find that page.</p>
      <a href="${siteUrl}">Back to ${escapeAttr(SITE_CONFIG.brandName)}</a>
    </main>
  </body>
</html>
`;
}
