import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class GetAssessmentByIdUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(id: string): Promise<any> {
    return await this.assessmentRepository.findById(id);
  }
}
