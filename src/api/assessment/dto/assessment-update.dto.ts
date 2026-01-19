import {
  IsOptional,
  IsString,
  IsNumber,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class AssessmentSettingsDto {
  @IsNumber()
  passing_score: number;
}

export class AssessmentUpdateDto {
  @IsString()
  @IsOptional()
  title: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  quizzes?: string[];

  @ValidateNested()
  @Type(() => AssessmentSettingsDto)
  @IsOptional()
  settings?: AssessmentSettingsDto;
}
