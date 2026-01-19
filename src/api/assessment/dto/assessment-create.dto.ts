import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class AssessmentSettingsDto {
  @IsNumber()
  passing_score: number;
}

export class AssessmentCreateDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  owner: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  quizzes?: string[];

  @ValidateNested()
  @Type(() => AssessmentSettingsDto)
  @IsOptional()
  settings?: AssessmentSettingsDto;
}
