/*
  Warnings:

  - You are about to drop the column `englishLevel` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "englishLevel",
ADD COLUMN     "english" "public"."EnglishLevel" NOT NULL DEFAULT 'BEGINNER';
