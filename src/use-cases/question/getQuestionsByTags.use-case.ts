import { Injectable } from '@nestjs/common';
import { QuestionRepository } from 'src/database/repositories/question.repository';

@Injectable()
export class GetQuestionsByTagsUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute(tags: string[]): Promise<any> {
    return await this.questionRepository.findByTags(tags);
  }
}
