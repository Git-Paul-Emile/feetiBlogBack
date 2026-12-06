import { prisma } from "../../lib/prisma.js";

/** Contenus publics du Blog à exposer dans le sitemap. */
export async function findSitemapContent() {
  const [articles, products, infoPages] = await Promise.all([
    prisma.blogArticle.findMany({ select: { slug: true, updatedAt: true }, orderBy: { position: "asc" } }),
    prisma.blogProduct.findMany({ select: { slug: true, updatedAt: true }, orderBy: { position: "asc" } }),
    prisma.blogInfoPage.findMany({ select: { slug: true, updatedAt: true } }),
  ]);
  return { articles, products, infoPages };
}
