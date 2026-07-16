import {
  Body,
  Controller,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDTO } from './dto/registerUser.dto';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post('register')
  async register(@Body() registerUserdto: RegisterDTO) {
    console.log('register user', registerUserdto);

    return this.authservice.register(registerUserdto);
  }

  @Post('login')
  async login(
    @Body() body: { username: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const tokens = await this.authservice.signIn(body.username, body.password);

    console.log("tokens",tokens);

    // Store refresh token in HttpOnly cookie
    res.cookie('refresh_token', tokens.refresh_token, {
      httpOnly: true,
      secure: false, // MUST be false for HTTP
      sameSite: 'lax', // 
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Return only access token to frontend
    return {
      access_token: tokens.access_token,
    };
  }

  @Post('refresh')
  async refresh(@Req() req) {
    const refreshToken = req.cookies.refresh_token;

    if (!refreshToken) throw new UnauthorizedException();

    const newAccessToken = this.authservice.refresh(refreshToken);

    return { access_token: (await newAccessToken).access_token };
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('refresh_token');
    return { message: 'Logged out successfully' };
  }
}
