import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class GetQuizzesByOwnerUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(ownerId: string): Promise<any> {
    return await this.quizRepository.findByOwner(ownerId);
  }
}
