import { Module } from '@nestjs/common';
import { AssessmentController } from './assessment.controller';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';
import {
  CreateAssessmentUseCase,
  DeleteAssessmentUseCase,
  GetAllAssessmentsUseCase,
  GetAssessmentByIdUseCase,
  GetAssessmentsByOwnerUseCase,
  UpdateAssessmentUseCase,
  AddQuizToAssessmentUseCase,
  RemoveQuizFromAssessmentUseCase,
  DuplicateAssessmentUseCase,
} from 'src/use-cases/assessment';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [AssessmentController],
  providers: [
    CreateAssessmentUseCase,
    GetAllAssessmentsUseCase,
    GetAssessmentByIdUseCase,
    GetAssessmentsByOwnerUseCase,
    UpdateAssessmentUseCase,
    DeleteAssessmentUseCase,
    AddQuizToAssessmentUseCase,
    RemoveQuizFromAssessmentUseCase,
    DuplicateAssessmentUseCase,
  ],
})
export class AssessmentModule {}
