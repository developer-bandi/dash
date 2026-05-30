-- CreateEnum
CREATE TYPE "Board" AS ENUM ('GENERAL', 'NEWS', 'QNA');

-- AlterTable
ALTER TABLE "posts" ADD COLUMN     "board" "Board" NOT NULL DEFAULT 'GENERAL';

-- CreateIndex
CREATE INDEX "posts_board_idx" ON "posts"("board");
