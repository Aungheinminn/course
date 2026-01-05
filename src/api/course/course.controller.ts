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
import {
  CreateCourseUseCase,
  DeleteCourseUseCase,
  GetAllCoursesUseCase,
  GetCourseByIdUseCase,
  GetCourseByInstructorIdUseCase,
  UpdateCourseUseCase,
} from 'src/use-cases';
import { CourseCreateDto } from './dto/course-create.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('course')
export class CourseController {
  constructor(
    private createCourseUseCase: CreateCourseUseCase,
    private getAllCoursesUseCase: GetAllCoursesUseCase,
    private getCourseByIdUseCase: GetCourseByIdUseCase,
    private getCourseByInstructorIdUseCase: GetCourseByInstructorIdUseCase,
    private updateCourseUseCase: UpdateCourseUseCase,
    private deleteCourseUseCase: DeleteCourseUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() courseCreateDto: CourseCreateDto) {
    return await this.createCourseUseCase.execute(courseCreateDto);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllCoursesUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('instructor/:id')
  async findByInstructorId(@Param('id') id: string) {
    return await this.getCourseByInstructorIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getCourseByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() courseUpdateDto: any) {
    return await this.updateCourseUseCase.execute(id, courseUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteCourseUseCase.execute(id);
  }
}
