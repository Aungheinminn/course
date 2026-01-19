import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class DeleteAssessmentUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(id: string): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.assessmentRepository.delete(id);

      return {
        success: true,
        message: 'Assessment deleted successfully',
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
