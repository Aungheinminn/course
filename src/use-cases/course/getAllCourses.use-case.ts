import { Injectable } from '@nestjs/common';
import { CourseRepository } from 'src/database/repositories/course.repository';

@Injectable()
export class GetAllCoursesUseCase {
  constructor(private courseRepository: CourseRepository) {}

  async execute(): Promise<any> {
    return await this.courseRepository.findAll();
  }
}
