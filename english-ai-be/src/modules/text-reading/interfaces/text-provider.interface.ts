import { EnglishLevel } from '@prisma/client';
import { IPagination } from './pagination.interface';

export interface ITextProvider {
  findByLevel(level: EnglishLevel, pagination?: IPagination);
}
