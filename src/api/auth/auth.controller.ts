import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { SignInUseCase } from 'src/use-cases';
import { SignInDto } from './dto/signIn.dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private signInUseCase: SignInUseCase) {}

  @Post('login')
  signIn(@Body() signInDto: SignInDto): Promise<{
    accessToken: string;
  }> {
    return this.signInUseCase.execute(signInDto.email, signInDto.password);
  }

  @UseGuards(AuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    if (!req.user) {
      return null;
    }
    return req.user;
  }
}
