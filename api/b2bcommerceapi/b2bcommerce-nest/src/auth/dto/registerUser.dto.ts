import { IsString, MinLength} from 'class-validator';

export class RegisterDTO{
    @IsString()
    fname!: string;
    @IsString()
    lname!: string;
    @IsString()
    email!: string;
    @IsString()
    @MinLength(8)
    password!: string;
    @IsString()
    phone!: string;
    @IsString()
    address!: string;
    @IsString()
    city!: string;
}