import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { CreateUserUseCase, DeleteUserUseCase, GetAllUsersUseCase, GetUserByEmailUseCase, GetUserByIdUseCase, UpdateUserUseCase } from 'src/use-cases';
import { DatabaseModule } from 'src/database/database.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [DatabaseModule, AuthModule],
  providers: [
    CreateUserUseCase,
    GetUserByEmailUseCase,
    GetAllUsersUseCase,
    GetUserByIdUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase
  ],
  controllers: [UserController],
})
export class UserModule {}
