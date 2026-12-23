ALTER TABLE "items" ADD COLUMN "position" integer DEFAULT 0 NOT NULL;
--> statement-breakpoint
WITH ranked_items AS (
  SELECT
    "id",
    ROW_NUMBER() OVER (
      PARTITION BY "list_id"
      ORDER BY "created_at" ASC, "id" ASC
    ) - 1 AS "new_position"
  FROM "items"
)
UPDATE "items"
SET "position" = ranked_items."new_position"
FROM ranked_items
WHERE "items"."id" = ranked_items."id";
