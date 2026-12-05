import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SEO } from './src/config/seo';
import { build404Html, buildHeadHtml, buildRobotsTxt, buildSitemapXml } from './src/seo/documents';

interface Deployment {
  /** Absolute site URL with trailing slash — used for canonical, OG, sitemap, JSON-LD */
  siteUrl: string;
  /** URL path the site is served from ("/" or "/repo/") — used as Vite's `base` */
  base: string;
  isPlaceholder: boolean;
}

/**
 * Work out where the site will live so canonical/sitemap/OG URLs are correct
 * without hard-coding anything:
 *  1. VITE_SITE_URL  (custom domain, or any explicit URL)
 *  2. GITHUB_REPOSITORY (set automatically in GitHub Actions)
 *  3. otherwise a clearly-flagged placeholder (local builds)
 */
function resolveDeployment(env: Record<string, string>): Deployment {
  const explicit = env.VITE_SITE_URL?.trim();
  if (explicit) {
    const url = new URL(explicit.endsWith('/') ? explicit : `${explicit}/`);
    return { siteUrl: url.href, base: url.pathname, isPlaceholder: false };
  }

  const repository = env.GITHUB_REPOSITORY;
  if (repository?.includes('/')) {
    const [owner, repo] = repository.toLowerCase().split('/');
    const host = `https://${owner}.github.io/`;
    const siteUrl = repo === `${owner}.github.io` ? host : `${host}${repo}/`;
    return { siteUrl, base: new URL(siteUrl).pathname, isPlaceholder: false };
  }

  const url = new URL(SEO.placeholderSiteUrl);
  return { siteUrl: url.href, base: '/', isPlaceholder: true };
}

/** Injects head tags into index.html and emits sitemap.xml, robots.txt, 404.html. */
function seoPlugin({ siteUrl, base, isPlaceholder }: Deployment): Plugin {
  const files: Record<string, { type: string; body: () => string }> = {
    'sitemap.xml': { type: 'application/xml', body: () => buildSitemapXml(siteUrl) },
    'robots.txt': { type: 'text/plain', body: () => buildRobotsTxt(siteUrl) },
    '404.html': { type: 'text/html', body: () => build404Html(siteUrl, base) },
  };

  let isSsr = false;

  return {
    name: 'vella-seo',
    transformIndexHtml(html, ctx) {
      let head = buildHeadHtml(siteUrl, base);

      // In production builds, preload the two Latin variable fonts so headings
      // and body text render without a fallback-font swap shift.
      if (ctx.bundle) {
        const fontPreloads = Object.keys(ctx.bundle)
          .filter((file) => /latin-wght-normal-.*\.woff2$/.test(file))
          .sort()
          .map(
            (file) =>
              `<link rel="preload" as="font" type="font/woff2" href="${base}${file}" crossorigin />`,
          );
        if (fontPreloads.length) head = `${head}\n    ${fontPreloads.join('\n    ')}`;
      }

      return html.replace('<!--seo-head-->', head);
    },

    buildStart() {
      if (isPlaceholder) {
        this.warn(
          `No site URL configured — using placeholder ${siteUrl}. ` +
            'Set VITE_SITE_URL (or build via GitHub Actions) before publishing.',
        );
      }
    },

    configResolved(config) {
      isSsr = Boolean(config.build.ssr);
    },

    // Production: emit the files (client build only — the SSR build is internal)
    generateBundle() {
      if (isSsr) return;
      for (const [fileName, { body }] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source: body() });
      }
    },

    // Dev: serve the same files so they can be checked at localhost
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = (req.url ?? '').split('?')[0].replace(base, '').replace(/^\//, '');
        const file = files[name];
        if (!file || name === '404.html') return next();
        res.setHeader('Content-Type', file.type);
        res.end(file.body());
      });
    },
  };
}

export default defineConfig(({ mode, isSsrBuild }) => {
  const deployment = resolveDeployment({ ...process.env, ...loadEnv(mode, process.cwd(), '') } as Record<string, string>);

  return {
    base: deployment.base,
    plugins: [react(), seoPlugin(deployment)],
    build: {
      // The SSR (prerender) build must not copy /public a second time
      copyPublicDir: !isSsrBuild,
    },
    ssr: {
      // Bundle these so Node never has to resolve their ESM/CJS entry points
      noExternal: ['framer-motion', 'lucide-react'],
    },
  };
});
