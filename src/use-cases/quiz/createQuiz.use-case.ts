import { Injectable } from '@nestjs/common';
import { QuizCreateDto } from 'src/api/quiz/dto/quiz-create.dto';
import { QuizRepository } from 'src/database/repositories/quiz.repository';

@Injectable()
export class CreateQuizUseCase {
  constructor(
    private quizRepository: QuizRepository,
  ) {}

  async execute(quiz: QuizCreateDto): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.quizRepository.create(quiz);
      
      return {
        success: true,
        message: 'Quiz created successfully',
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
