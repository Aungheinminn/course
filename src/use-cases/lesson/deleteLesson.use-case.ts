import { Injectable } from '@nestjs/common';
import { LessonRepository } from 'src/database/repositories/lesson.repository';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class DeleteLessonUseCase {
  constructor(
    private lessonRepository: LessonRepository,
    private moduleRepository: ModuleRepository,
  ) {}

  async execute(id: string): Promise<{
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

      // Remove lesson from module's lessons array
      const module = await this.moduleRepository.findById(existingLesson.module_id);
      if (module) {
        module.lessons = module.lessons.filter((lessonId: any) => lessonId.toString() !== id);
        await this.moduleRepository.update(existingLesson.module_id, { lessons: module.lessons });
      }

      await this.lessonRepository.delete(id);
      return {
        success: true,
        message: 'Lesson deleted successfully',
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
