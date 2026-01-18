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
  CreateQuestionUseCase,
  DeleteQuestionUseCase,
  GetAllQuestionsUseCase,
  GetQuestionByIdUseCase,
  GetQuestionsByOwnerUseCase,
  GetQuestionsByTagsUseCase,
  UpdateQuestionUseCase,
} from 'src/use-cases/question';
import { QuestionCreateDto } from './dto/question-create.dto';
import { QuestionUpdateDto } from './dto/question-update.dto';

@Controller('question')
export class QuestionController {
  constructor(
    private createQuestionUseCase: CreateQuestionUseCase,
    private getAllQuestionsUseCase: GetAllQuestionsUseCase,
    private getQuestionByIdUseCase: GetQuestionByIdUseCase,
    private getQuestionsByOwnerUseCase: GetQuestionsByOwnerUseCase,
    private getQuestionsByTagsUseCase: GetQuestionsByTagsUseCase,
    private updateQuestionUseCase: UpdateQuestionUseCase,
    private deleteQuestionUseCase: DeleteQuestionUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() question: QuestionCreateDto) {
    return await this.createQuestionUseCase.execute(question);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllQuestionsUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('owner/:ownerId')
  async findByOwner(@Param('ownerId') ownerId: string) {
    return await this.getQuestionsByOwnerUseCase.execute(ownerId);
  }

  @UseGuards(AuthGuard)
  @Get('tags')
  async findByTags(@Query('tags') tags: string) {
    const tagsArray = tags.split(',').map(tag => tag.trim());
    return await this.getQuestionsByTagsUseCase.execute(tagsArray);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getQuestionByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() questionUpdateDto: QuestionUpdateDto) {
    return await this.updateQuestionUseCase.execute(id, questionUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteQuestionUseCase.execute(id);
  }
}
