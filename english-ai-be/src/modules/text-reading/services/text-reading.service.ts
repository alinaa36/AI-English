import { Inject, Injectable } from '@nestjs/common';
import { CEFRLevel } from '../enums/cefr-level.enum';
import { IPagination } from '../interfaces/pagination.interface';
import type { ITextProvider } from '../interfaces/text-provider.interface';
import { TEXT_PROVIDER } from '../constants/text-provider.token';

@Injectable()
export class TextReadingService {
  constructor(
    @Inject(TEXT_PROVIDER)
    private readonly textProvider: ITextProvider,
  ) {}

  async getTextByLevel(level: CEFRLevel, pagination: IPagination) {
    return this.textProvider.findByLevel(level, pagination);
  }
}
