import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class DuplicateQuizUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(quizId: string): Promise<{
    success: boolean;
    message: string;
    data?: any;
  }> {
    try {
      const duplicatedQuiz = await this.quizRepository.duplicate(quizId);
      
      return {
        success: true,
        message: 'Quiz duplicated successfully',
        data: duplicatedQuiz,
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
