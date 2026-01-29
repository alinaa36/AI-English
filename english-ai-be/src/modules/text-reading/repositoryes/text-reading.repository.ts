import { Injectable } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { BaseRepository } from 'src/modules/common/repositories/base.repository';

@Injectable()
export class TextReadingRepository extends BaseRepository<
  PrismaService['text'],
  User,
  Prisma.TextCreateInput,
  Prisma.TextUpdateInput,
  Prisma.TextWhereUniqueInput,
  Prisma.TextWhereInput
> {
  constructor(private readonly prisma: PrismaService) {
    super(prisma.text);
  }

  async findMany(params: {
    where?: Prisma.TextWhereInput;
    skip?: number;
    take?: number;
  }) {
    const { where, skip, take } = params;
    return this.prisma.text.findMany({
      where,
      skip,
      take,
    });
  }
}
