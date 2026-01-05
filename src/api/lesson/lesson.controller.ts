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
  CreateLessonUseCase,
  DeleteLessonUseCase,
  GetAllLessonsUseCase,
  GetLessonByIdUseCase,
  GetLessonsByModuleIdUseCase,
  UpdateLessonUseCase,
} from 'src/use-cases';
import { LessonCreateDto } from './dto/lesson-create.dto';

@Controller('lesson')
export class LessonController {
  constructor(
    private createLessonUseCase: CreateLessonUseCase,
    private getAllLessonsUseCase: GetAllLessonsUseCase,
    private getLessonByIdUseCase: GetLessonByIdUseCase,
    private getLessonsByModuleIdUseCase: GetLessonsByModuleIdUseCase,
    private updateLessonUseCase: UpdateLessonUseCase,
    private deleteLessonUseCase: DeleteLessonUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() lesson: LessonCreateDto) {
    return await this.createLessonUseCase.execute(lesson);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllLessonsUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('module/:moduleId')
  async findByModuleId(@Param('moduleId') moduleId: string) {
    return await this.getLessonsByModuleIdUseCase.execute(moduleId);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getLessonByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() lessonUpdateDto: any) {
    return await this.updateLessonUseCase.execute(id, lessonUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteLessonUseCase.execute(id);
  }
}
