import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserRepository } from '../repository/user.repository';
import { isCompleteProfileDto } from '../dto/update-level.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(createUserDto: CreateUserDto) {
    return await this.userRepository.create(createUserDto);
  }

  async isCompleteProfile(id: string, updateData: isCompleteProfileDto) {
    return await this.userRepository.update({ id }, {...updateData, isProfileComplete: true});
  }

  async findByEmail(email: string) {
    return await this.userRepository.findOne({ email });
  }
  async getUserById(id: string) {
    return await this.userRepository.findOne({ id });
  }

  async updateUser(id: string, updateData: Partial<CreateUserDto>) {
    return await this.userRepository.update({ id }, updateData);
  }
}
