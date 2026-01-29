import { Field, registerEnumType } from '@nestjs/graphql';
import { EnglishLevel } from '@prisma/client';

registerEnumType(EnglishLevel, {
  name: 'EnglishLevel',
});
