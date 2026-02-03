import { Field, InputType } from '@nestjs/graphql';
import { EnglishLevel } from '@prisma/client';
import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';

@InputType()
export class isCompleteProfileDto {
  @Field({ nullable: true })
  @IsEnum(EnglishLevel)
  english?: EnglishLevel;
}
