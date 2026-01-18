import { Module } from '@nestjs/common';
import { ModuleController } from './module.controller';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';
import {
  CreateModuleUseCase,
  DeleteModuleUseCase,
  GetAllModulesUseCase,
  GetModuleByIdUseCase,
  GetModulesByCourseIdUseCase,
  UpdateModuleUseCase,
} from 'src/use-cases';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [ModuleController],
  providers: [
    CreateModuleUseCase,
    GetAllModulesUseCase,
    GetModuleByIdUseCase,
    GetModulesByCourseIdUseCase,
    UpdateModuleUseCase,
    DeleteModuleUseCase,
  ],
})
export class ModuleModule {}
