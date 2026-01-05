import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { GetUserByEmailUseCase, SignInUseCase } from 'src/use-cases';
import { DatabaseModule } from 'src/database/database.module';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        global: true,
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1hr' },
      }),
      inject: [ConfigService],
    }),
    DatabaseModule
  ],
  providers: [SignInUseCase, GetUserByEmailUseCase, AuthGuard],
  controllers: [AuthController],
  exports: [AuthGuard, JwtModule],
})
export class AuthModule {}
