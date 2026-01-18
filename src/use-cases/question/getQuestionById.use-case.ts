import { Injectable } from '@nestjs/common';
import { QuestionRepository } from 'src/database/repositories/question.repository';

@Injectable()
export class GetQuestionByIdUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute(id: string): Promise<any> {
    return await this.questionRepository.findById(id);
  }
}
