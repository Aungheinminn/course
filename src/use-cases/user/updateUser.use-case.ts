import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/database/repositories/user.repository';

@Injectable()
export class UpdateUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(id: string, user: any): Promise<{
    success: boolean;
    message: string;
    data?: any;
  }> {
    try {
      const updatedUser = await this.userRepository.update(id, user);
      if (!updatedUser) {
        return {
          success: false,
          message: 'User not found',
        };
      }
      return {
        success: true,
        message: 'User updated successfully',
        data: updatedUser,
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
