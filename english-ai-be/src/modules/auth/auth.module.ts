import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './services/auth.service';
import { AuthResolver } from './resolvers/auth.resolver';
import { PassportModule } from '@nestjs/passport';
import { AppConfigModule } from 'src/config/app/config.module';
import { JwtStrategy } from '../common/strategy/jwt.access-strategy';
import { JwtRefreshStrategy } from '../common/strategy/jwt.refresh-strategy';
import { AuthController } from './controllers/auth.controller';
import { GoogleStrategy } from '../common/strategy/jwt.google-strategy';

@Module({
  imports: [
    UsersModule,
    AppConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthResolver, JwtStrategy, JwtRefreshStrategy, GoogleStrategy],
  exports: [ PassportModule],
})
export class AuthModule {}
