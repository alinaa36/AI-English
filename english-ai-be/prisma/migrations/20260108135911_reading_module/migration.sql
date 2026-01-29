/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Text` table. All the data in the column will be lost.
  - You are about to drop the column `difficulty` on the `Text` table. All the data in the column will be lost.
  - You are about to drop the column `estimatedTime` on the `Text` table. All the data in the column will be lost.
  - You are about to drop the column `metadata` on the `Text` table. All the data in the column will be lost.
  - You are about to drop the column `textId` on the `Text` table. All the data in the column will be lost.
  - You are about to drop the column `topics` on the `Text` table. All the data in the column will be lost.
  - You are about to drop the column `wordCount` on the `Text` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."Text_textId_key";

-- AlterTable
ALTER TABLE "Text" DROP COLUMN "createdAt",
DROP COLUMN "difficulty",
DROP COLUMN "estimatedTime",
DROP COLUMN "metadata",
DROP COLUMN "textId",
DROP COLUMN "topics",
DROP COLUMN "wordCount";

-- CreateTable
CREATE TABLE "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_TextCategories" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_TextCategories_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Category_name_key" ON "Category"("name");

-- CreateIndex
CREATE INDEX "_TextCategories_B_index" ON "_TextCategories"("B");

-- AddForeignKey
ALTER TABLE "_TextCategories" ADD CONSTRAINT "_TextCategories_A_fkey" FOREIGN KEY ("A") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TextCategories" ADD CONSTRAINT "_TextCategories_B_fkey" FOREIGN KEY ("B") REFERENCES "Text"("id") ON DELETE CASCADE ON UPDATE CASCADE;
