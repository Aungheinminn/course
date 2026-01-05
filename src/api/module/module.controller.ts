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
  CreateModuleUseCase,
  DeleteModuleUseCase,
  GetAllModulesUseCase,
  GetModuleByIdUseCase,
  GetModulesByCourseIdUseCase,
  UpdateModuleUseCase,
} from 'src/use-cases';
import { ModuleCreateDto } from './dto/module-create.dto';

@Controller('module')
export class ModuleController {
  constructor(
    private createModuleUseCase: CreateModuleUseCase,
    private getAllModulesUseCase: GetAllModulesUseCase,
    private getModuleByIdUseCase: GetModuleByIdUseCase,
    private getModulesByCourseIdUseCase: GetModulesByCourseIdUseCase,
    private updateModuleUseCase: UpdateModuleUseCase,
    private deleteModuleUseCase: DeleteModuleUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(@Body() module: ModuleCreateDto) {
    return await this.createModuleUseCase.execute(module);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllModulesUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('course/:courseId')
  async findByCourseId(@Param('courseId') courseId: string) {
    return await this.getModulesByCourseIdUseCase.execute(courseId);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getModuleByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() moduleUpdateDto: any) {
    return await this.updateModuleUseCase.execute(id, moduleUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteModuleUseCase.execute(id);
  }
}
