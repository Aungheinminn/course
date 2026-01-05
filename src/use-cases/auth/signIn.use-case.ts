import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { GetUserByEmailUseCase } from 'src/use-cases/user';
import * as argon2 from 'argon2';

@Injectable()
export class SignInUseCase {
  constructor(
    private getUserByEmailUseCase: GetUserByEmailUseCase,
    private jwtService: JwtService,
  ) {}

  async execute(email: string, password: string): Promise<any> {
    const user = await this.getUserByEmailUseCase.execute(email);
    const verifyPassword = await argon2.verify(user.password, password);


    console.log(user.password, password, verifyPassword);

    if (!user && !verifyPassword) {
      throw new UnauthorizedException();
    }

    const payload = { email: user.email, id: user._id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
