import { Module } from '@nestjs/common';
import { LessonController } from './lesson.controller';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';
import {
  CreateLessonUseCase,
  DeleteLessonUseCase,
  GetAllLessonsUseCase,
  GetLessonByIdUseCase,
  GetLessonsByModuleIdUseCase,
  UpdateLessonUseCase,
} from 'src/use-cases';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [LessonController],
  providers: [
    CreateLessonUseCase,
    GetAllLessonsUseCase,
    GetLessonByIdUseCase,
    GetLessonsByModuleIdUseCase,
    UpdateLessonUseCase,
    DeleteLessonUseCase,
  ],
})
export class LessonModule {}
