import { Module } from '@nestjs/common';
import { TextReadingService } from './services/text-reading.service';
import { TextReadingResolver } from './resolvers/text-reading.resolver';
import { HuggingFaceAdapter } from './adapters/higgingface.adapter';
import { TEXT_PROVIDER } from './constants/text-provider.token';

@Module({
  providers: [
    TextReadingService,
    HuggingFaceAdapter,
    {
      provide: TEXT_PROVIDER,
      useClass: HuggingFaceAdapter,
    },
    TextReadingResolver,
  ],
  exports: [TextReadingService],
})
export class TextReadingModule {}
