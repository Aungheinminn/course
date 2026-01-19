import { Module } from '@nestjs/common';
import { QuizController } from './quiz.controller';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';
import {
  CreateQuizUseCase,
  DeleteQuizUseCase,
  GetAllQuizzesUseCase,
  GetQuizByIdUseCase,
  GetQuizzesByOwnerUseCase,
  GetQuizzesByTagsUseCase,
  UpdateQuizUseCase,
} from 'src/use-cases/quiz';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [QuizController],
  providers: [
    CreateQuizUseCase,
    GetAllQuizzesUseCase,
    GetQuizByIdUseCase,
    GetQuizzesByOwnerUseCase,
    GetQuizzesByTagsUseCase,
    UpdateQuizUseCase,
    DeleteQuizUseCase,
  ],
})
export class QuizModule {}
