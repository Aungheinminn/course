import { IsNotEmpty, IsString, IsOptional, IsNumber, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class QuizSettingsDto {
    @IsNumber()
    passing_score: number;
}

export class QuizCreateDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    owner: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    questions?: string[];

    @ValidateNested()
    @Type(() => QuizSettingsDto)
    @IsOptional()
    settings?: QuizSettingsDto;
}
