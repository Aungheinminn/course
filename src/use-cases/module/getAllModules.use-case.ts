import { Injectable } from '@nestjs/common';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class GetAllModulesUseCase {
  constructor(private moduleRepository: ModuleRepository) {}

  async execute(): Promise<any> {
    return await this.moduleRepository.findAll();
  }
}
