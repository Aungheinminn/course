import { Injectable } from '@nestjs/common';
import { QuestionRepository } from 'src/database/repositories/question.repository';

@Injectable()
export class UpdateQuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute(id: string, question: any): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.questionRepository.update(id, question);
      
      return {
        success: true,
        message: 'Question updated successfully',
      };
    } catch (error) {
      if (error instanceof Error) {
        return {
          success: false,
          message: error.message,
        };
      } else {
        return {
          success: false,
          message: 'Unknown error',
        };
      }
    }
  }
}
