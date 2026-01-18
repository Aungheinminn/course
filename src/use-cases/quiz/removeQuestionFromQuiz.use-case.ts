import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class RemoveQuestionFromQuizUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(quizId: string, questionId: string): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.quizRepository.removeQuestion(quizId, questionId);
      
      return {
        success: true,
        message: 'Question removed from quiz successfully',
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
