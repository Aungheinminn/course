import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class UpdateAssessmentUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(
    id: string,
    assessment: any,
  ): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.assessmentRepository.update(id, assessment);

      return {
        success: true,
        message: 'Assessment updated successfully',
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
