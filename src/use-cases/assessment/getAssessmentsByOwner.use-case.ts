import { Injectable } from '@nestjs/common';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';

@Injectable()
export class GetAssessmentsByOwnerUseCase {
  constructor(private assessmentRepository: AssessmentRepository) {}

  async execute(ownerId: string): Promise<any> {
    return await this.assessmentRepository.findByOwner(ownerId);
  }
}
