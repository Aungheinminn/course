import { Injectable } from '@nestjs/common';
import { QuestionRepository } from 'src/database/repositories/question.repository';

@Injectable()
export class GetQuestionsByOwnerUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute(ownerId: string): Promise<any> {
    return await this.questionRepository.findByOwner(ownerId);
  }
}
