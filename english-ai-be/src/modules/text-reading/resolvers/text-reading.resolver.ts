import { Args, Query, Resolver } from '@nestjs/graphql';
import { TextReadingService } from '../services/text-reading.service';
import { TextDto } from 'src/redis/dto/text.dto';
import { GetTextDto } from '../dtos/get-text.dto';
import { EnglishLevel } from '@prisma/client';

@Resolver()
export class TextReadingResolver {
  constructor(private readonly textReadingService: TextReadingService) {}

  @Query(() => [TextDto])
  async getTextsByLevel(@Args('getText') getText: GetTextDto) {
    const pagination = { limit: getText.limit, page: getText.page };
    return this.textReadingService.getTextByLevel(getText.level, pagination);
  }
}
