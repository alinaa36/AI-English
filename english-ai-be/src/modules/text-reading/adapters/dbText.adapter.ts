import { Injectable } from '@nestjs/common';
import { IPagination } from '../interfaces/pagination.interface';
import { TextReadingRepository } from '../repositoryes/text-reading.repository';
import { EnglishLevel } from '@prisma/client';

@Injectable()
export class DbTextAdapter {
  constructor(private readonly textRepository: TextReadingRepository) {}

  async findByLevel(level: EnglishLevel, pagination: IPagination) {
    const texts = await this.textRepository.findMany({
      where: { level },
      skip: pagination.page,
      take: pagination.limit,
    });
    return texts;
  }
}
