import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class RemoveQuizFromAssessmentUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(
    assessmentId: string,
    quizId: string,
  ): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.assessmentRepository.removeQuiz(assessmentId, quizId);

      return {
        success: true,
        message: 'Quiz removed from assessment successfully',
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
