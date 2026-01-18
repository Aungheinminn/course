import { Injectable } from '@nestjs/common';
import { QuestionCreateDto } from 'src/api/question/dto/question-create.dto';
import { QuestionRepository } from 'src/database/repositories/question.repository';

@Injectable()
export class CreateQuestionUseCase {
  constructor(
    private questionRepository: QuestionRepository,
  ) {}

  async execute(question: QuestionCreateDto): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.questionRepository.create(question);
      
      return {
        success: true,
        message: 'Question created successfully',
      };
    } catch (error) {
      if (error instanceof Error) {
        return {
          success: false,
          message: error.message,
        };
      } else {
        return {
          success: false,
          message: 'Unknown error',
        };
      }
    }
  }
}
