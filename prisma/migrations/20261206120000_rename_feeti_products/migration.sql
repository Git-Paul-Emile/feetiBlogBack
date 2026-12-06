-- Migration de données : noms commerciaux des produits (retours client du 29/11/2026).
-- Fééti Ticket devient Fééti Store, Feeti Accès devient Fééti Access, casse normale partout.
UPDATE "feeti_blog"."products" SET "name" = 'Fééti Store' WHERE "slug" = 'tickets';
UPDATE "feeti_blog"."products" SET "name" = 'Fééti Play' WHERE "slug" = 'play';
UPDATE "feeti_blog"."products" SET "name" = 'Fééti Access' WHERE "slug" = 'acces';
UPDATE "feeti_blog"."products" SET "name" = 'Fééti Na Fééti' WHERE "slug" = 'na-feeti';
UPDATE "feeti_blog"."products"
SET "description" = REPLACE("description", 'FEETI NA FEETI', 'Fééti Na Fééti'),
    "quoteAttribution" = REPLACE("quoteAttribution", 'FEETI NA FEETI', 'Fééti Na Fééti')
WHERE "slug" = 'na-feeti';
