import { Field, ObjectType } from '@nestjs/graphql';
import { CEFRLevel } from 'src/modules/text-reading/enums/cefr-level.enum';

@ObjectType()
export class TextDto {
  @Field({nullable: true})
  title: string;

  @Field({nullable: true})
  lang: string;

  @Field({nullable: true})
  text: string;

  @Field(() => String)
  cefr_level: CEFRLevel;
}
