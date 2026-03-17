import { IsEmail, IsNotEmpty } from 'class-validator';
export class FetchUserDetailsRequestDto {
  @IsNotEmpty()
  userId: string;
}