import { Injectable } from '@nestjs/common';
import { QuestionRepository } from 'src/database/repositories/question.repository';

@Injectable()
export class GetAllQuestionsUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute(): Promise<any> {
    return await this.questionRepository.findAll();
  }
}
