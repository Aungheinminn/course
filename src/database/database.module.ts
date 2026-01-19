import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRepository } from 'src/database/repositories/user.repository';
import {
  Image,
  ImageSchema,
  Quiz,
  QuizSchema,
  Assessment,
  AssessmentSchema,
  User,
  UserSchema,
} from 'src/database/schemas';
import { Course, CourseSchema } from 'src/database/schemas';
import { Module as ModuleClass, ModuleSchema } from 'src/database/schemas';
import { CourseRepository } from 'src/database/repositories/course.repository';
import { ModuleRepository } from 'src/database/repositories/module.repository';
import { Lesson, LessonSchema } from './schemas/lesson.schema';
import { LessonRepository } from './repositories/lesson.repository';
import { ImageRepository } from 'src/database/repositories/image.repository';
import { AssessmentRepository } from 'src/database/repositories/assessment.repository';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

const schemas = [
  { name: User.name, schema: UserSchema },
  { name: Course.name, schema: CourseSchema },
  { name: ModuleClass.name, schema: ModuleSchema },
  { name: Lesson.name, schema: LessonSchema },
  { name: Image.name, schema: ImageSchema },
  { name: Assessment.name, schema: AssessmentSchema },
  { name: Quiz.name, schema: QuizSchema },
];
const repositories = [
  UserRepository,
  CourseRepository,
  ModuleRepository,
  LessonRepository,
  ImageRepository,
  AssessmentRepository,
  QuizRepository,
];
@Module({
  imports: [MongooseModule.forFeature(schemas)],
  providers: [...repositories],
  exports: [...repositories],
})
export class DatabaseModule {}
