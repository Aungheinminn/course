import { Injectable } from '@nestjs/common';
import { ModuleRepository } from 'src/database/repositories/module.repository';

@Injectable()
export class GetModulesByCourseIdUseCase {
  constructor(private moduleRepository: ModuleRepository) {}

  async execute(courseId: string): Promise<any> {
    return await this.moduleRepository.findByCourseId(courseId);
  }
}
