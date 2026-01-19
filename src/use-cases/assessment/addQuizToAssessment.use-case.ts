import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class AddQuizToAssessmentUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(
    assessmentId: string,
    quizId: string,
  ): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.assessmentRepository.addQuiz(assessmentId, quizId);

      return {
        success: true,
        message: 'Quiz added to assessment successfully',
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
