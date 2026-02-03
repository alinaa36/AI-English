import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from '../services/auth.service';
import { LoginDto } from '../dto/login.dto';
import { RegisterResponse } from '../dto/register-response.dto';
import { RegisterDto } from '../dto/register.dto';
import { Response } from 'express';
import { User } from 'src/modules/common/decorators/user.decorator';
import { UseGuards } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RefreshGuard } from 'src/modules/common/quards/auth.refresh-quard';
import { AccessGuard } from 'src/modules/common/quards/auth.access-quard';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => RegisterResponse)
  async register(
    @Context() { res }: { res: Response },
    @Args('input') data: RegisterDto,
  ): Promise<RegisterResponse> {
    const accessToken = await this.authService.register(res, data);
    return accessToken;
  }

  @Mutation(() => RegisterResponse)
  async login(
    @Context() { res }: { res: Response },
    @Args('data') data: LoginDto,
  ) {
    const accessToken = await this.authService.signIn(res, data);
    return accessToken;
  }

  @UseGuards(RefreshGuard)
  @Mutation(() => Boolean)
  async refreshTokens(
    @Context() { res }: { res: Response },
    @User('sub') userId: string,
  ) {
    await this.authService.refreshTokens(res, userId);
    return true;
  }

  @UseGuards(AccessGuard)
  @Mutation(() => Boolean)
  async logout(
    @Context() { res }: { res: Response },
  ) {
    await this.authService.logout(res);
    return true;
  }
}