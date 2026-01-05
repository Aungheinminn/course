import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/database/repositories/user.repository';

@Injectable()
export class GetUserByEmailUseCase {
  constructor(private userRepository: UserRepository) {}
  async execute(email: string): Promise<any> {
    return await this.userRepository.findOne(email);
  }
}
