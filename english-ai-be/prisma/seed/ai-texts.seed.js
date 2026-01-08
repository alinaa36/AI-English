import { PrismaClient, EnglishLevel } from '@prisma/client';
import fs from 'fs';
import { parse } from 'csv-parse/sync';

const prisma = new PrismaClient();

const levelMapper = {
  A1: EnglishLevel.BEGINNER,
  A2: EnglishLevel.ELEMENTARY,
  B1: EnglishLevel.INTERMEDIATE,
  B2: EnglishLevel.UPPER_INTERMEDIATE,
  C1: EnglishLevel.ADVANCED,
  C2: EnglishLevel.ADVANCED,
};

async function main() {
  console.log('🚀 Початок імпорту...');

  const fileContent = fs.readFileSync(
    'prisma/seed/ai_english_reading.csv',
    'utf-8',
  );
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  console.log(`📊 Знайдено записів у CSV: ${records.length}`);
  console.log('--------------------------------------------');

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < records.length; i++) {
    const record = records[i];
    try {
      const levelValue =
        levelMapper[record.level.toUpperCase()] || EnglishLevel.BEGINNER;

      const updatedText = await prisma.text.upsert({
        where: { id: record.id },
        update: {},
        create: {
          id: record.id,
          title: record.title,
          content: record.text,
          level: levelValue,
          categories: {
            connectOrCreate: {
              where: { name: record.category },
              create: { name: record.category },
            },
          },
        },
      });

      successCount++;
      console.log(
        `✅ [${successCount}/${records.length}] Додано: "${updatedText.title}" (ID: ${updatedText.id})`,
      );
    } catch (error) {
      errorCount++;
      console.error(
        `❌ Помилка на рядку ${i + 2} (ID: ${record.id}):`,
        error instanceof Error ? error.message : error,
      );
    }
  }

  console.log('--------------------------------------------');
  console.log(`🏁 Імпорт завершено!`);
  console.log(`📈 Успішно: ${successCount}`);
  console.log(`📉 Помилок: ${errorCount}`);
}

main()
  .catch((e) => {
    console.error('💥 Критична помилка скрипта:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
