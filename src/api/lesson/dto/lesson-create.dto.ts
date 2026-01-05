import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class LessonCreateDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsOptional()
    content: string;

    @IsString()
    @IsNotEmpty()
    course_id: string;

    @IsString()
    @IsNotEmpty()
    module_id: string;
}
