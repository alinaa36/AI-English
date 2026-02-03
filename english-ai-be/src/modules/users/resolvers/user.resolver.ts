import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserService } from '../services/user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { isCompleteProfileDto } from '../dto/update-level.dto';
import { UseGuards } from '@nestjs/common';
import { User } from 'src/modules/common/decorators/user.decorator';
import { UserDto } from '../dto/user.dto';
import { AccessGuard } from 'src/modules/common/quards/auth.access-quard';
@Resolver('User')
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation(() => UserDto)
  async createUser(@Args('input') input: CreateUserDto) {
    return this.userService.createUser(input);
  }

  @UseGuards(AccessGuard)
  @Mutation(() => UserDto)
  async updateUser(
    @User('sub') userId: string,
    @Args('input') input: isCompleteProfileDto,
  ) {
    return this.userService.isCompleteProfile(userId, input);
  }

  @UseGuards(AccessGuard)
  @Query(() => UserDto)
  async getUserById(@User('sub') userId: string) {
    return this.userService.getUserById(userId);
  }
}
