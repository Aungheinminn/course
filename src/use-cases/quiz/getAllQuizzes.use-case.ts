import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class GetAllQuizzesUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(): Promise<any> {
    return await this.quizRepository.findAll();
  }
}
