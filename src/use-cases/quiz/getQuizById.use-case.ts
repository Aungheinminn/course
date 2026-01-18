import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class GetQuizByIdUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(id: string): Promise<any> {
    return await this.quizRepository.findById(id);
  }
}
