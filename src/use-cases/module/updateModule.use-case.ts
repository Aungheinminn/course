import { Injectable } from '@nestjs/common';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class UpdateModuleUseCase {
  constructor(private moduleRepository: ModuleRepository) {}

  async execute(id: string, module: any): Promise<{
    success: boolean;
    message: string;
    data?: any;
  }> {
    try {
      const updatedModule = await this.moduleRepository.update(id, module);
      if (!updatedModule) {
        return {
          success: false,
          message: 'Module not found',
        };
      }
      return {
        success: true,
        message: 'Module updated successfully',
        data: updatedModule,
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
