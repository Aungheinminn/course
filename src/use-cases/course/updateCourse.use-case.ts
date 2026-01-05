import { Injectable } from '@nestjs/common';
import { CourseRepository } from 'src/database/repositories/course.repository';

@Injectable()
export class UpdateCourseUseCase {
  constructor(private courseRepository: CourseRepository) {}

  async execute(id: string, course: any): Promise<{
    success: boolean;
    message: string;
    data?: any;
  }> {
    try {
      const updatedCourse = await this.courseRepository.update(id, course);
      if (!updatedCourse) {
        return {
          success: false,
          message: 'Course not found',
        };
      }
      return {
        success: true,
        message: 'Course updated successfully',
        data: updatedCourse,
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
