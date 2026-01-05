import { Module } from '@nestjs/common';
import { CourseController } from './course.controller';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';
import { CreateCourseUseCase, DeleteCourseUseCase, GetAllCoursesUseCase, GetCourseByIdUseCase, GetCourseByInstructorIdUseCase, UpdateCourseUseCase } from 'src/use-cases';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [CourseController],
  providers: [
    CreateCourseUseCase,
    GetAllCoursesUseCase,
    GetCourseByInstructorIdUseCase,
    GetCourseByIdUseCase,
    UpdateCourseUseCase,
    DeleteCourseUseCase
  ]
})
export class CourseModule {}
