import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { EnglishLevel } from '../enum/english-level.enum';

export class UpdateUser {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  surname?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsEnum(EnglishLevel)
  @IsOptional()
  english?: EnglishLevel;

  @IsString()
  @IsOptional()
  privider?: string;

  @IsString()
  @IsOptional()
  providerId?: string;
}
