import { IsDate, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UserResponseDto {
  @IsString()
  @IsNotEmpty()
  readonly id: string;

  @IsString()
  @IsNotEmpty()
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  readonly username: string;

  @IsString()
  @IsNotEmpty()
  readonly role: string;

  @IsDate()
  @IsOptional()
  readonly createdAt;

  @IsDate()
  @IsOptional()
  readonly updatedAt;
}
