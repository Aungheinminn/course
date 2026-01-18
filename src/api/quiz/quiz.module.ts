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
  UpdateQuizUseCase,
  AddQuestionToQuizUseCase,
  RemoveQuestionFromQuizUseCase,
  DuplicateQuizUseCase,
} from 'src/use-cases/quiz';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [QuizController],
  providers: [
    CreateQuizUseCase,
    GetAllQuizzesUseCase,
    GetQuizByIdUseCase,
    GetQuizzesByOwnerUseCase,
    UpdateQuizUseCase,
    DeleteQuizUseCase,
    AddQuestionToQuizUseCase,
    RemoveQuestionFromQuizUseCase,
    DuplicateQuizUseCase,
  ],
})
export class QuizModule {}
