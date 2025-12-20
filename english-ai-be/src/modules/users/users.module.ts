import { Module } from '@nestjs/common';
import { UserRepository } from './repository/user.repository';
import { UserResolver } from './resolvers/user.resolver';
import { UserService } from './services/user.service';
import { PrismaModule } from 'prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [UserService, UserResolver, UserRepository],
  exports: [UserService],
})
export class UsersModule {}
