import { Injectable } from '@nestjs/common';
import { CourseRepository } from 'src/database/repositories/course.repository';

@Injectable()
export class GetCourseByIdUseCase {
  constructor(private courseRepository: CourseRepository) {}

  async execute(id: string): Promise<any> {
    return await this.courseRepository.findById(id);
  }
}
