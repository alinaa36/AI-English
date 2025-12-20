// dto/user.dto.ts
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { EnglishLevel } from '@prisma/client';

@ObjectType()
export class UserDto {
  @Field(() => String)
  id: string;

  @Field()
  email: string;

  @Field()
  name: string;

  @Field()
  surname: string;

  @Field(() => String, { nullable: true })
  english?: string;
}
