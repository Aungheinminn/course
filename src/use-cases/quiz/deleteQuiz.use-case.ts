import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class DeleteQuizUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(id: string): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.quizRepository.delete(id);
      
      return {
        success: true,
        message: 'Quiz deleted successfully',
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
