import { IsOptional, IsString, IsArray, ArrayMinSize, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class OptionDto {
    @IsString()
    @IsOptional()
    text: string;

    @IsOptional()
    isCorrect: boolean;
}

export class QuestionUpdateDto {
    @IsString()
    @IsOptional()
    content: string;

    @IsArray()
    @ArrayMinSize(2)
    @ValidateNested({ each: true })
    @Type(() => OptionDto)
    @IsOptional()
    options: OptionDto[];

    @IsString()
    @IsOptional()
    explanation: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    tags: string[];
}
