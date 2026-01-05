import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { UserCreateDto } from 'src/api/user/dto/user-create.dto';
import { UserResponseDto } from 'src/api/user/dto/user-response.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';
import {
  CreateUserUseCase,
  DeleteUserUseCase,
  GetAllUsersUseCase,
  GetUserByEmailUseCase,
  GetUserByIdUseCase,
  UpdateUserUseCase,
} from 'src/use-cases';

@Controller('user')
export class UserController {
  constructor(
    private getUserByEmailUseCase: GetUserByEmailUseCase,
    private createUserUseCase: CreateUserUseCase,
    private getAllUsersUseCase: GetAllUsersUseCase,
    private getUserByIdUseCase: GetUserByIdUseCase,
    private updateUserUseCase: UpdateUserUseCase,
    private deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post()
  async create(@Req() req: Request): Promise<{
    success: boolean;
    message: string;
  }> {
    const user: UserCreateDto = req.body;
    return await this.createUserUseCase.execute(user);
  }

  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    return await this.getAllUsersUseCase.execute();
  }

  @UseGuards(AuthGuard)
  @Get('by-email')
  findByEmail(@Query('email') email: string): Promise<UserResponseDto> {
    return this.getUserByEmailUseCase.execute(email);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getUserByIdUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() userUpdateDto: any) {
    return await this.updateUserUseCase.execute(id, userUpdateDto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.deleteUserUseCase.execute(id);
  }
}
