import { Field, ObjectType } from '@nestjs/graphql';
import { EnglishLevel } from '@prisma/client';

@ObjectType()
export class TextDto {
  @Field({nullable: true})
  title: string;


  @Field({nullable: true})
  content: string;

  @Field(() => String)
  level: EnglishLevel;
}
