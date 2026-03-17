import { IsEmail, IsNotEmpty } from 'class-validator';
export class LogInUserRequestDto {

    @IsNotEmpty()
    fullname: string;

    @IsNotEmpty()
    identity: string;

    //@IsNotEmpty()
    deviceToken: string;

    @IsNotEmpty()
    device: string;

    @IsNotEmpty()
    loginMethod: string;
}
