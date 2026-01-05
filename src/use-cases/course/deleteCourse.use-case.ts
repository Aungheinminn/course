import { Injectable } from '@nestjs/common';
import { CourseRepository } from 'src/database/repositories/course.repository';

@Injectable()
export class DeleteCourseUseCase {
  constructor(private courseRepository: CourseRepository) {}

  async execute(id: string): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      const deletedCourse = await this.courseRepository.delete(id);
      if (!deletedCourse) {
        return {
          success: false,
          message: 'Course not found',
        };
      }
      return {
        success: true,
        message: 'Course deleted successfully',
      };
    } catch (error) {
      if (error instanceof Error) {
        return {
          success: false,
          message: error.message,
        };
      } else {
        return {
          success: false,
          message: 'Unknown error',
        };
      }
    }
  }
}
