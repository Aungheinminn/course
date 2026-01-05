import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRepository } from 'src/database/repositories/user.repository';
import { User, UserSchema } from 'src/database/schemas';
import { Course, CourseSchema } from 'src/database/schemas';
import { Module as ModuleClass, ModuleSchema } from 'src/database/schemas';
import { CourseRepository } from 'src/database/repositories/course.repository';
import { ModuleRepository } from 'src/database/repositories/module.repository';
import { Lesson, LessonSchema } from './schemas/lesson.schema';
import { LessonRepository } from './repositories/lesson.repository';

const schemas = [
  { name: User.name, schema: UserSchema }, 
  { name: Course.name, schema: CourseSchema }, 
  { name: ModuleClass.name, schema: ModuleSchema },
  { name: Lesson.name, schema: LessonSchema }
];
const repositories = [UserRepository, CourseRepository, ModuleRepository, LessonRepository];
@Module({
  imports: [MongooseModule.forFeature(schemas)],
  providers: [...repositories],
  exports: [...repositories],
})
export class DatabaseModule {}
