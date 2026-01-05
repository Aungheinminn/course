import { IsBoolean, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CourseCreateDto {
 @IsString()
 @IsNotEmpty()
 readonly name: string;
 
 @IsString()
 @IsOptional()
 readonly description: string;

 @IsString()
 @IsNotEmpty()
 readonly instructor_id: string;

 @IsString()
 @IsNotEmpty()
 readonly category: string;
 
 @IsString()
 @IsNotEmpty()
 readonly level: string;
 
 @IsString()
 @IsOptional()
 readonly thumbnail: string;
 
 @IsBoolean()
 @IsNotEmpty()
 readonly is_published: boolean;
}