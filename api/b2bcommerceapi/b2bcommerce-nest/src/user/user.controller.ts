import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt-auth/jwt-auth.guard';
import { UserService } from './user.service';
import { User } from './schemas/user.schema';
import { emit } from 'process';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async GetProfile(@Request() req) {
    const userid = req.user.sub;
    const usermodel  = await this.userService.getUserById(userid);
    const response = {
        fname:usermodel?.fname,
        lname: usermodel?.lname,
        email: usermodel?.email,
        id: usermodel?._id,
        role:usermodel?.role,
        phone: usermodel?.phone,
        address : usermodel?.address,
        city: usermodel?.city
    }
    return response;
  }

}
