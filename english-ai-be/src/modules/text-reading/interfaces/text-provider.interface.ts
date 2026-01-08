import { CEFRLevel } from '../enums/cefr-level.enum';
import { IPagination } from './pagination.interface';

export interface ITextProvider {
  findByLevel(level: CEFRLevel, pagination: IPagination);
}
