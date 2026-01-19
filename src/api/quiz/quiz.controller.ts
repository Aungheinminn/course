import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from 'src/common/guards/auth.guard';
import {
  CreateQuizUseCase,
  DeleteQuizUseCase,
  GetAllQuizzesUseCase,
  GetQuizByIdUseCase,
  GetQuizzesByOwnerUseCase,
  GetQuizzesByTagsUseCase,
  UpdateQuizUseCase,
} from 'src/use-cases/quiz';
import { QuizCreateDto } from './dto/quiz-create.dto';
import { QuizUpdateDto } from './dto/quiz-update.dto';

@Controller('quiz')
export class QuizController {
  constructor(
    private createQuizUseCase: CreateQuizUseCase,
    private getAllQuizsUseCase: GetAllQuizzesUseCase,
    private getQuizByIdUseCase: GetQuizByIdUseCase,
    private getQuizsByOwnerUseCase: GetQuizzesByOwnerUseCase,
    private getQuizsByTagsUseCase: GetQuizzesByTagsUseCase,
    private updateQuizUseCase: UpdateQuizUseCase,
    private deleteQuizUseCase: DeleteQuizUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() quiz: QuizCreateDto) {
    return await this.createQuizUseCase.execute(quiz);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllQuizsUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('owner/:ownerId')
  async findByOwner(@Param('ownerId') ownerId: string) {
    return await this.getQuizsByOwnerUseCase.execute(ownerId);
  }

  @UseGuards(AuthGuard)
  @Get('tags')
  async findByTags(@Query('tags') tags: string) {
    const tagsArray = tags.split(',').map(tag => tag.trim());
    return await this.getQuizsByTagsUseCase.execute(tagsArray);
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
}
