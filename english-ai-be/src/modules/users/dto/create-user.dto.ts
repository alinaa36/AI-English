import { Field, InputType } from '@nestjs/graphql';
import { EnglishLevel, Role } from '@prisma/client';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';
import { VALIDATION_MESSAGES } from 'src/modules/common/constants/messages.constants';

@InputType()
export class CreateUserDto {
  @Field()
  @IsString()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.NOT_EMPTY('Name') })
  @Matches(/\S/, { message: VALIDATION_MESSAGES.ONLY_SPACES('Name') })
  name: string;

  @Field()
  @IsString()
  @IsOptional()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.NOT_EMPTY('Surname') })
  @Matches(/\S/, { message: VALIDATION_MESSAGES.ONLY_SPACES('Surname') })
  surname?: string;

  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsEnum(Role)
  @IsOptional()
  role: Role;

  @Field()
  @IsEnum(EnglishLevel)
  @IsOptional()
  english?: EnglishLevel;

  @Field()
  @IsString()
  @IsOptional()
  @IsNotEmpty({ message: VALIDATION_MESSAGES.NOT_EMPTY('Name') })
  @Matches(/\S/, { message: VALIDATION_MESSAGES.ONLY_SPACES('Name') })
  @MinLength(8, { message: VALIDATION_MESSAGES.MIN_LENGTH('Password', 8) })
  password?: string;

  @IsString()
  @IsOptional()
  provider?: string;

  @IsString()
  @IsOptional()
  providerId?: string;

  @IsString()
  @IsOptional()
  picture?: string;

  @IsBoolean()
  @IsOptional()
  isCompleteProfile?: boolean;
}
