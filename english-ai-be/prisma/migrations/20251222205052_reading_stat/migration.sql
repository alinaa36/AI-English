-- CreateTable
CREATE TABLE "Text" (
    "id" TEXT NOT NULL,
    "textId" TEXT,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "level" "EnglishLevel" NOT NULL,
    "difficulty" DOUBLE PRECISION NOT NULL,
    "wordCount" INTEGER NOT NULL,
    "estimatedTime" INTEGER NOT NULL,
    "topics" TEXT[],
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Text_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReadingProgress" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "textId" TEXT NOT NULL,
    "currentPosition" INTEGER NOT NULL,
    "totalLength" INTEGER NOT NULL,
    "progressPercentage" DOUBLE PRECISION NOT NULL,
    "timeSpentSeconds" INTEGER NOT NULL DEFAULT 0,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "lastReadAt" TIMESTAMP(3),
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReadingProgress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReadingStatistics" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "totalTextsRead" INTEGER NOT NULL DEFAULT 0,
    "totalWordsRead" INTEGER NOT NULL DEFAULT 0,
    "lastReadDate" TIMESTAMP(3),
    "currentStreak" INTEGER NOT NULL DEFAULT 0,
    "longestStreak" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReadingStatistics_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Text_textId_key" ON "Text"("textId");

-- CreateIndex
CREATE UNIQUE INDEX "ReadingProgress_userId_textId_key" ON "ReadingProgress"("userId", "textId");

-- AddForeignKey
ALTER TABLE "ReadingProgress" ADD CONSTRAINT "ReadingProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReadingProgress" ADD CONSTRAINT "ReadingProgress_textId_fkey" FOREIGN KEY ("textId") REFERENCES "Text"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReadingStatistics" ADD CONSTRAINT "ReadingStatistics_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
