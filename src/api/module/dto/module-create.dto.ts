import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class ModuleCreateDto {
    @IsString()
    @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description: string;

  @IsString()
  @IsNotEmpty()
  course_id: string;
}
