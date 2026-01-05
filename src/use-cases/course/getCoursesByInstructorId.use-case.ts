import { Injectable } from "@nestjs/common";
import { CourseRepository } from "src/database/repositories/course.repository";

@Injectable()
export class GetCourseByInstructorIdUseCase {
    constructor( private courseRepository: CourseRepository) {}

    async execute(id: string): Promise<any> {
        return await this.courseRepository.findByInstructorId(id);
    }
}