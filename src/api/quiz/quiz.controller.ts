import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from 'src/common/guards/auth.guard';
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
import { QuizCreateDto } from './dto/quiz-create.dto';
import { QuizUpdateDto } from './dto/quiz-update.dto';
import { AddQuestionDto } from './dto/add-question.dto';

@Controller('quiz')
export class QuizController {
  constructor(
    private createQuizUseCase: CreateQuizUseCase,
    private getAllQuizzesUseCase: GetAllQuizzesUseCase,
    private getQuizByIdUseCase: GetQuizByIdUseCase,
    private getQuizzesByOwnerUseCase: GetQuizzesByOwnerUseCase,
    private updateQuizUseCase: UpdateQuizUseCase,
    private deleteQuizUseCase: DeleteQuizUseCase,
    private addQuestionToQuizUseCase: AddQuestionToQuizUseCase,
    private removeQuestionFromQuizUseCase: RemoveQuestionFromQuizUseCase,
    private duplicateQuizUseCase: DuplicateQuizUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() quiz: QuizCreateDto) {
    return await this.createQuizUseCase.execute(quiz);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllQuizzesUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('owner/:ownerId')
  async findByOwner(@Param('ownerId') ownerId: string) {
    return await this.getQuizzesByOwnerUseCase.execute(ownerId);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getQuizByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() quizUpdateDto: QuizUpdateDto) {
    return await this.updateQuizUseCase.execute(id, quizUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteQuizUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Post(':id/questions')
  async addQuestion(@Param('id') id: string, @Body() addQuestionDto: AddQuestionDto) {
    return await this.addQuestionToQuizUseCase.execute(id, addQuestionDto.questionId);
  }

  @UseGuards(AuthGuard)
  @Delete(':id/questions/:questionId')
  async removeQuestion(@Param('id') id: string, @Param('questionId') questionId: string) {
    return await this.removeQuestionFromQuizUseCase.execute(id, questionId);
  }

  @UseGuards(AuthGuard)
  @Post(':id/duplicate')
  async duplicate(@Param('id') id: string) {
    return await this.duplicateQuizUseCase.execute(id);
  }
}
