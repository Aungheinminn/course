import { Module } from '@nestjs/common';
import { QuestionController } from './question.controller';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';
import {
  CreateQuestionUseCase,
  DeleteQuestionUseCase,
  GetAllQuestionsUseCase,
  GetQuestionByIdUseCase,
  GetQuestionsByOwnerUseCase,
  GetQuestionsByTagsUseCase,
  UpdateQuestionUseCase,
} from 'src/use-cases/question';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [QuestionController],
  providers: [
    CreateQuestionUseCase,
    GetAllQuestionsUseCase,
    GetQuestionByIdUseCase,
    GetQuestionsByOwnerUseCase,
    GetQuestionsByTagsUseCase,
    UpdateQuestionUseCase,
    DeleteQuestionUseCase,
  ],
})
export class QuestionModule {}
