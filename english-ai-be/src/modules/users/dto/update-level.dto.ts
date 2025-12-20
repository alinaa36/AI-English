import { Field, InputType } from "@nestjs/graphql";
import { EnglishLevel } from "@prisma/client";
import { IsEnum, IsOptional, IsString } from "class-validator";

@InputType()
export class UpdateUserDto {
    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    name?: string;

    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    surname?: string;
    
    @Field({ nullable: true })
    @IsString()
    @IsOptional()
    email?: string;

    @Field({ nullable: true })
    @IsEnum(EnglishLevel)
    @IsOptional()
    english?: EnglishLevel;

}