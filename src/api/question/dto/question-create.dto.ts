import { IsNotEmpty, IsString, IsArray, ArrayMinSize, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class OptionDto {
    @IsString()
    @IsNotEmpty()
    text: string;

    @IsNotEmpty()
    isCorrect: boolean;
}

export class QuestionCreateDto {
    @IsString()
    @IsNotEmpty()
    content: string;

    @IsArray()
    @ArrayMinSize(2)
    @ValidateNested({ each: true })
    @Type(() => OptionDto)
    options: OptionDto[];

    @IsString()
    @IsNotEmpty()
    explanation: string;

    @IsString()
    @IsNotEmpty()
    owner: string;

    @IsArray()
    @IsString({ each: true })
    tags: string[];
}
