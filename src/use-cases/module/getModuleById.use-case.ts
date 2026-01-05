import { Injectable } from '@nestjs/common';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class GetModuleByIdUseCase {
  constructor(private moduleRepository: ModuleRepository) {}

  async execute(id: string): Promise<any> {
    return await this.moduleRepository.findById(id);
  }
}
