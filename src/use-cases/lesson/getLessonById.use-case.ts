import { Injectable } from '@nestjs/common';
import { LessonRepository } from 'src/database/repositories/lesson.repository';

@Injectable()
export class GetLessonByIdUseCase {
  constructor(private lessonRepository: LessonRepository) {}

  async execute(id: string): Promise<any> {
    return await this.lessonRepository.findById(id);
  }
}
