import { IsNotEmpty, IsString } from 'class-validator';

export class AddQuizDto {
  @IsString()
  @IsNotEmpty()
  quizId: string;
}
