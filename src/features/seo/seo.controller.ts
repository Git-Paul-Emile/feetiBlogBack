import type { RequestHandler } from "express";
import { asyncHandler } from "../../core/http/asyncHandler.js";
import { getSitemapXml } from "./seo.service.js";

export const sitemapController: RequestHandler = asyncHandler(async (_request, response) => {
  const xml = await getSitemapXml();
  response
    .status(200)
    .type("application/xml")
    .set("Cache-Control", "public, max-age=3600")
    .send(xml);
});
