import { Field, InputType, Int, registerEnumType } from "@nestjs/graphql";
import { EnglishLevel } from "@prisma/client";
import { IsEnum, IsInt, Min } from 'class-validator';

registerEnumType(EnglishLevel, {
  name: 'EnglishLevel',
});

@InputType()
export class GetTextDto {
  @Field(() => EnglishLevel)
  @IsEnum(EnglishLevel)
  level: EnglishLevel

  @Field(() => Int)
  @IsInt()
  @Min(1)
  page: number;

  @Field(() => Int)
  @IsInt()
  @Min(1)
  limit: number;
}