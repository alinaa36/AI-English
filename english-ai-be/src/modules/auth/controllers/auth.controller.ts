import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { type Response } from 'express';
import { AuthService } from '../services/auth.service';
import { GoogleOauthGuard } from 'src/modules/common/quards/auth.google-quard';
import { type GoogleReq } from '../types/google-req.type';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  @UseGuards(GoogleOauthGuard)
  async googleAuth() {}
  @Get('google/callback')
  @UseGuards(GoogleOauthGuard)
  async googleAuthRedirect(
    @Req() req: GoogleReq,
    @Res({ passthrough: true }) res: Response,
  ) {
    const user = await this.authService.googleLogin(res, req);

    if (!user.isProfileComplete) {
      return res.redirect('http://localhost:5173/onboarding/english-level');
    }

    return res.redirect('http://localhost:5173/dashboard');
  }
}
