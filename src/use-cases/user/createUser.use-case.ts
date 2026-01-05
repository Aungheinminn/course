import { Injectable } from '@nestjs/common';
import { UserCreateDto } from 'src/api/user/dto/user-create.dto';
import { UserRepository } from 'src/database/repositories/user.repository';
import * as argon2 from 'argon2';

@Injectable()
export class CreateUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(user: UserCreateDto): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      const userData = {
        ...user,
        password: await argon2.hash(user.password || ''),
      };
      await this.userRepository.create(userData);
      return {
        success: true,
        message: 'User created successfully',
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
