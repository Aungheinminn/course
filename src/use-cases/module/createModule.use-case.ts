import { Injectable } from '@nestjs/common';
import { ModuleCreateDto } from 'src/api/module/dto/module-create.dto';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class CreateModuleUseCase {
  constructor(private moduleRepository: ModuleRepository) {}

  async execute(module: ModuleCreateDto): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      await this.moduleRepository.create(module);
      return {
        success: true,
        message: 'Module created successfully',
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
