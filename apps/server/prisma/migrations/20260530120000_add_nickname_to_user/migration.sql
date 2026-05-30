-- AlterTable
ALTER TABLE "users" ADD COLUMN "nickname" TEXT;

UPDATE "users" SET "nickname" = CONCAT('user_', LEFT("id", 8)) WHERE "nickname" IS NULL;

ALTER TABLE "users" ALTER COLUMN "nickname" SET NOT NULL;

CREATE UNIQUE INDEX "users_nickname_key" ON "users"("nickname");
