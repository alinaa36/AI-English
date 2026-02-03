// dto/user.dto.ts
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { EnglishLevel } from '@prisma/client';

@ObjectType()
export class UserDto {
  @Field(() => String)
  id: string;

  @Field()
  email: string;

  @Field({nullable: true})
  name: string;

  @Field({nullable: true})
  surname: string;

  @Field(() => String, { nullable: true })
  english?: string;

  @Field(() => Boolean)
  isCompleteProfile: boolean;
}
