import { Injectable } from '@nestjs/common';
import { AssessmentCreateDto } from 'src/api/assessment/dto/assessment-create.dto';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class CreateAssessmentUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(assessment: AssessmentCreateDto): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.assessmentRepository.create(assessment);

      return {
        success: true,
        message: 'Assessment created successfully',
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
