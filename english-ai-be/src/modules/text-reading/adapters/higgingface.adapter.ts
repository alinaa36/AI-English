import axios from 'axios';
import { CEFRLevel } from '../enums/cefr-level.enum';
import { IPagination } from '../interfaces/pagination.interface';
import { ITextProvider } from '../interfaces/text-provider.interface';
import { Injectable } from '@nestjs/common';

@Injectable()
export class HuggingFaceAdapter implements ITextProvider {
  async findByLevel(level: CEFRLevel, pagination: IPagination) {
    const texts = await axios.get(
      `https://datasets-server.huggingface.co/rows?dataset=UniversalCEFR%2Felg_cefr_en&config=default&split=train&offset=${pagination.page}&length=${pagination.limit}`,
    );
    const filteredTexts = texts.data.rows
      .filter((item) => item.row.cefr_level === level)
      .map((item) => ({
        title: item.row.title ?? 'No title',
        lang: item.row.lang ?? 'en',
        text: item.row.text ?? '',
        cefr_level: item.row.cefr_level ?? 'A1',
      }));
    console.log(filteredTexts);

    return filteredTexts;
  }
}
