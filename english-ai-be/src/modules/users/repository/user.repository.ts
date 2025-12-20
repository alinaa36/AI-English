import { Injectable } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { BaseRepository } from 'src/modules/common/repositories/base.repository';

@Injectable()
export class UserRepository extends BaseRepository<
  PrismaService['user'],
  User,
  Prisma.UserCreateInput,
  Prisma.UserUpdateInput,
  Prisma.UserWhereUniqueInput,
  Prisma.UserWhereInput
> {
  constructor(private readonly prisma: PrismaService) {super(prisma.user)}
}
