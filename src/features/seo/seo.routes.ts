import { Router } from "express";
import { sitemapController } from "./seo.controller.js";

export const seoRoutes = Router();

// Servi publiquement sous https://<blog>/sitemap.xml via une réécriture Vercel.
seoRoutes.get("/sitemap.xml", sitemapController);
