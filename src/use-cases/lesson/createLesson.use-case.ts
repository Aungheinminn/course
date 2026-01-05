import { Injectable } from '@nestjs/common';
import { LessonCreateDto } from 'src/api/lesson/dto/lesson-create.dto';
import { LessonRepository } from 'src/database/repositories/lesson.repository';

@Injectable()
export class CreateLessonUseCase {
  constructor(
    private lessonRepository: LessonRepository,
  ) {}

  async execute(lesson: LessonCreateDto): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.lessonRepository.create(lesson);
      
      return {
        success: true,
        message: 'Lesson created successfully',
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
