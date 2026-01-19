import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class DuplicateAssessmentUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(assessmentId: string): Promise<{
    success: boolean;
    message: string;
    data?: any;
  }> {
    try {
      const duplicatedAssessment =
        await this.assessmentRepository.duplicate(assessmentId);

      return {
        success: true,
        message: 'Assessment duplicated successfully',
        data: duplicatedAssessment,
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
