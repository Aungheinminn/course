import { Injectable } from '@nestjs/common';
import { LessonRepository } from 'src/database/repositories/lesson.repository';

@Injectable()
export class GetLessonsByModuleIdUseCase {
  constructor(private lessonRepository: LessonRepository) {}

  async execute(moduleId: string): Promise<any> {
    return await this.lessonRepository.findByModuleId(moduleId);
  }
}
