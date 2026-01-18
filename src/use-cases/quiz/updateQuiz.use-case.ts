import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class UpdateQuizUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(id: string, quiz: any): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.quizRepository.update(id, quiz);
      
      return {
        success: true,
        message: 'Quiz updated successfully',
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
