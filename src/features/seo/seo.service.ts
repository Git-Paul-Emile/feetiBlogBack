import { env } from "../../config/env.js";
import { findSitemapContent } from "./seo.repository.js";
import { buildSitemapXml, type SitemapEntry } from "./sitemap.js";

const staticPaths = ["/", "/blog", "/tutoriels", "/contact", "/regie"];

/**
 * Pages d'information encore servies par le Blog et liées depuis le site.
 * Les autres (CGU, confidentialité…) renvoient désormais vers Fééti Store.
 */
const linkedInfoPages = new Set(["brand-presse"]);

export async function getSitemapXml(): Promise<string> {
  const { articles, products, infoPages } = await findSitemapContent();
  const entries: SitemapEntry[] = [
    ...staticPaths.map((path) => ({ path })),
    ...articles.map((article) => ({ path: `/blog/${article.slug}`, lastModified: article.updatedAt })),
    ...products.map((product) => ({ path: `/produits/${product.slug}`, lastModified: product.updatedAt })),
    ...infoPages
      .filter((page) => linkedInfoPages.has(page.slug))
      .map((page) => ({ path: `/${page.slug}`, lastModified: page.updatedAt })),
  ];
  return buildSitemapXml(env.FRONTEND_BASE_URL, entries);
}
