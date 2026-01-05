import { Injectable } from '@nestjs/common';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class DeleteModuleUseCase {
  constructor(private moduleRepository: ModuleRepository) {}

  async execute(id: string): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      const deletedModule = await this.moduleRepository.delete(id);
      if (!deletedModule) {
        return {
          success: false,
          message: 'Module not found',
        };
      }
      return {
        success: true,
        message: 'Module deleted successfully',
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
