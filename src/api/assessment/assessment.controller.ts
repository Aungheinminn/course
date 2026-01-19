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
  CreateAssessmentUseCase,
  DeleteAssessmentUseCase,
  GetAllAssessmentsUseCase,
  GetAssessmentByIdUseCase,
  GetAssessmentsByOwnerUseCase,
  UpdateAssessmentUseCase,
  AddQuizToAssessmentUseCase,
  RemoveQuizFromAssessmentUseCase,
  DuplicateAssessmentUseCase,
} from 'src/use-cases/assessment';
import { AssessmentCreateDto } from './dto/assessment-create.dto';
import { AssessmentUpdateDto } from './dto/assessment-update.dto';
import { AddQuizDto } from './dto/add-quiz.dto';

@Controller('assessment')
export class AssessmentController {
  constructor(
    private createAssessmentUseCase: CreateAssessmentUseCase,
    private getAllAssessmentsUseCase: GetAllAssessmentsUseCase,
    private getAssessmentByIdUseCase: GetAssessmentByIdUseCase,
    private getAssessmentsByOwnerUseCase: GetAssessmentsByOwnerUseCase,
    private updateAssessmentUseCase: UpdateAssessmentUseCase,
    private deleteAssessmentUseCase: DeleteAssessmentUseCase,
    private addQuizToAssessmentUseCase: AddQuizToAssessmentUseCase,
    private removeQuizFromAssessmentUseCase: RemoveQuizFromAssessmentUseCase,
    private duplicateAssessmentUseCase: DuplicateAssessmentUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() assessment: AssessmentCreateDto) {
    return await this.createAssessmentUseCase.execute(assessment);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllAssessmentsUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('owner/:ownerId')
  async findByOwner(@Param('ownerId') ownerId: string) {
    return await this.getAssessmentsByOwnerUseCase.execute(ownerId);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getAssessmentByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() assessmentUpdateDto: AssessmentUpdateDto,
  ) {
    return await this.updateAssessmentUseCase.execute(id, assessmentUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteAssessmentUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Post(':id/quizzes')
  async addQuiz(@Param('id') id: string, @Body() addQuizDto: AddQuizDto) {
    return await this.addQuizToAssessmentUseCase.execute(id, addQuizDto.quizId);
  }

  @UseGuards(AuthGuard)
  @Delete(':id/quizzes/:quizId')
  async removeQuiz(@Param('id') id: string, @Param('quizId') quizId: string) {
    return await this.removeQuizFromAssessmentUseCase.execute(id, quizId);
  }

  @UseGuards(AuthGuard)
  @Post(':id/duplicate')
  async duplicate(@Param('id') id: string) {
    return await this.duplicateAssessmentUseCase.execute(id);
  }
}
