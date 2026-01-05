import { Injectable } from '@nestjs/common';
import { LessonRepository } from 'src/database/repositories/lesson.repository';

@Injectable()
export class GetAllLessonsUseCase {
  constructor(private lessonRepository: LessonRepository) {}

  async execute(): Promise<any> {
    return await this.lessonRepository.findAll();
  }
}
