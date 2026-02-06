import {
  BadRequestException,
  Injectable,
  Logger,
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
import { GoogleReq } from '../types/google-req.type';
import { AuthProvider } from '../enums/auth-provider.enum';
import { User } from '@prisma/client';
import { FirebaseRepository } from 'src/modules/firebase/service/firebase.repository';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly appConfig: AppConfig,
    private readonly firebaseRepository: FirebaseRepository,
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

  async handleGoogleRegister(res: Response, data: GoogleReq): Promise<User> {
    const newUser = await this.userService.createUser({
      name: data.user.name,
      email: data.user.email,
      provider: data.user.provider,
      providerId: data.user.providerId,
      picture: data.user.picture,
      role: 'USER',
    });

    const tokens = this.generateTokens(newUser);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return newUser;
  }

  async signIn(res: Response, data: LoginDto): Promise<RegisterResponse> {
    const user = await this.userService.findByEmail(data.email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password!);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = this.generateTokens(user);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return { id: user.id };
  }

  async googleLogin(res: Response, req: GoogleReq): Promise<User> {
    const userExists = await this.userService.findByEmail(req.user.email);

    if (!userExists) {
      return await this.handleGoogleRegister(res, req);
    }

    if (userExists.provider !== AuthProvider.GOOGLE) {
      return await this.updateExistingGoogleUser(res, userExists, req);
    }

    const tokens = this.generateTokens(userExists);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);
    return userExists;
  }

  async updateExistingGoogleUser(
    res: Response,
    userExists: any,
    req: GoogleReq,
  ): Promise<User> {
    const newUser = await this.userService.updateUser(userExists.id, {
      provider: req.user.provider,
      providerId: req.user.providerId,
      picture: req.user.picture,
    });

    const tokens = this.generateTokens(newUser);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return newUser;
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

  async logout(res: Response): Promise<void> {
    setAuthCookies(res, '', '');
  }
}
