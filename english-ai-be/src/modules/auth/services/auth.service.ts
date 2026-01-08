import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/modules/users/services/user.service';
import bcrypt from 'bcrypt';
import { LoginDto } from '../dto/login.dto';
import { RegisterResponse } from '../dto/register-response.dto';
import { RegisterDto } from '../dto/register.dto';
import { setAuthCookies } from '../cookies/auth.cookie';
import { Response } from 'express';
import { AppConfig } from 'src/config/app/app.config';
import { JwtPayload } from '../interfeces/payload.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly appConfig: AppConfig,
  ) {}

  async register(res: Response, data: RegisterDto): Promise<RegisterResponse> {
    const existingUser = await this.userService.findByEmail(data.email);

    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await this.userService.createUser({
      ...data,
      password: hashedPassword,
      role: 'USER',
      english: 'BEGINNER',
    });

    const tokens = this.generateTokens(newUser);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return { id: newUser.id };
  }

  async signIn(res: Response, data: LoginDto): Promise<RegisterResponse> {
    const user = await this.userService.findByEmail(data.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = this.generateTokens(user);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return { id: user.id };
  }

  async refreshTokens(
    res: Response,
    userId: string,
  ): Promise<RegisterResponse> {
    const user = await this.userService.getUserById(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const tokens = this.generateTokens(user);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return { id: user.id };
  }

  private generateTokens(user: JwtPayload) {
    const accessToken = this.jwtService.sign(
      { sub: user.id, email: user.email },
      { expiresIn: this.appConfig.jwt.accessTokenExpiresIn },
    );

    const refreshToken = this.jwtService.sign(
      { sub: user.id },
      { expiresIn: this.appConfig.jwt.refreshTokenExpiresIn },
    );

    return {
      accessToken,
      refreshToken,
    };
  }
}
