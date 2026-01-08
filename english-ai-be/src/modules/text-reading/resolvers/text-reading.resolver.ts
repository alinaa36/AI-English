import { Args, Query, Resolver } from '@nestjs/graphql';
import { TextReadingService } from '../services/text-reading.service';
import { CEFRLevel } from '../enums/cefr-level.enum';
import { TextDto } from 'src/redis/dto/text.dto';

@Resolver()
export class TextReadingResolver {
  constructor(private readonly textReadingService: TextReadingService) {}

  @Query(() => [TextDto])
  async getTextsByLevel(
    @Args('level', { type: () => String }) level: CEFRLevel,
    @Args('page', { type: () => Number }) page: number,
    @Args('limit', { type: () => Number }) limit: number,
  ) {
    const pagination = { page, limit };
    return this.textReadingService.getTextByLevel(level, pagination);
  }
}
