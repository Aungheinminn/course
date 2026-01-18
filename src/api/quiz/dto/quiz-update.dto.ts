import { IsOptional, IsString, IsNumber, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class QuizSettingsDto {
    @IsNumber()
    passing_score: number;
}

export class QuizUpdateDto {
    @IsString()
    @IsOptional()
    title: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    questions?: string[];

    @ValidateNested()
    @Type(() => QuizSettingsDto)
    @IsOptional()
    settings?: QuizSettingsDto;
}
