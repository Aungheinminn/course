import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class GetQuizzesByTagsUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(tags: string[]): Promise<any> {
    return await this.quizRepository.findByTags(tags);
  }
}
