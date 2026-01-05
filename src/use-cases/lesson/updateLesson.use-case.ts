import { Injectable } from '@nestjs/common';
import { LessonRepository } from 'src/database/repositories/lesson.repository';

@Injectable()
export class UpdateLessonUseCase {
  constructor(private lessonRepository: LessonRepository) {}

  async execute(
    id: string,
    lesson: any,
  ): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      const existingLesson = await this.lessonRepository.findById(id);
      if (!existingLesson) {
        return {
          success: false,
          message: 'Lesson not found',
        };
      }

      await this.lessonRepository.update(id, lesson);
      return {
        success: true,
        message: 'Lesson updated successfully',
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
