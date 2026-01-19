import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class GetAllAssessmentsUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(): Promise<any> {
    return await this.assessmentRepository.findAll();
  }
}
