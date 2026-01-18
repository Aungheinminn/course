import { Injectable } from '@nestjs/common';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class AddQuestionToQuizUseCase {
  constructor(private quizRepository: QuizRepository) {}

  async execute(quizId: string, questionId: string): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.quizRepository.addQuestion(quizId, questionId);
      
      return {
        success: true,
        message: 'Question added to quiz successfully',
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
