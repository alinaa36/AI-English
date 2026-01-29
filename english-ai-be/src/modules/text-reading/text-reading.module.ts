import { Module } from '@nestjs/common';
import { TextReadingService } from './services/text-reading.service';
import { TextReadingResolver } from './resolvers/text-reading.resolver';
import { HuggingFaceAdapter } from './adapters/higgingface.adapter';
import { TEXT_PROVIDER } from './constants/text-provider.token';
import { DbTextAdapter } from './adapters/dbText.adapter';
import { TextReadingRepository } from './repositoryes/text-reading.repository';

@Module({
  providers: [
    TextReadingRepository,
    TextReadingService,
    HuggingFaceAdapter,
    DbTextAdapter,
    {
      provide: TEXT_PROVIDER,
      useClass: DbTextAdapter,
    },
    TextReadingResolver,
  ],
  exports: [TextReadingService],
})
export class TextReadingModule {}
