import { Injectable } from "@nestjs/common";
import { CourseCreateDto } from "src/api/course/dto/course-create.dto";
import { CourseRepository } from "src/database/repositories/course.repository";

@Injectable()
export class CreateCourseUseCase {
    constructor(
        private courseRepository: CourseRepository    
    ) {}

    async execute(course: CourseCreateDto) {
        return await this.courseRepository.create(course)
    }
}