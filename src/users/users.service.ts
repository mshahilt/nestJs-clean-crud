import { Inject, Injectable } from '@nestjs/common';
import { User } from 'src/domain/entities/user/user.entity';
import { UserProps } from 'src/domain/entities/user/user.props';
import type { JobRepository } from 'src/domain/repositories/job.repository';
import type { UserRepository } from 'src/domain/repositories/user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { BusinessException } from 'src/common/exceptions/business.exception';
import { UpdatedUserDto } from './dto/update-user.dto';
import { USER_REPOSITORY } from './user-repository.token';
import { JOB_REPOSITORY } from 'src/jobs/job-repository.token';

@Injectable()
export class UsersService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: UserRepository,
    @Inject(JOB_REPOSITORY)
    private readonly jobRepo: JobRepository,
  ) {}

  async create(data: CreateUserDto) {
    try {
      if (data.jobId) {
        const job = await this.jobRepo.findById(data.jobId);
        if (!job) {
          throw new BusinessException('JOB_NOT_FOUND', 'Job not found', 404);
        }
      }
      const user = User.create({
        name: data.name,
        email: data.email,
        age: data.age,
        jobId: data.jobId,
      });
      return await this.userRepo.create(user);
    } catch (error) {
      if (error instanceof BusinessException) {
        throw error;
      }
      throw new BusinessException('INVALID_USER', 'Invalid user data', 400);
    }
  }

  async findAll() {
    return await this.userRepo.findAll();
  }

  async findOne(id: string) {
    const user = await this.userRepo.findById(id);

    if (!user) {
      throw new BusinessException('USER_NOT_FOUND', 'User not found', 404);
    }

    return user;
  }

  async update(id: string, data: UpdatedUserDto) {
    try {
      if (data.jobId) {
        const job = await this.jobRepo.findById(data.jobId);
        if (!job) {
          throw new BusinessException('JOB_NOT_FOUND', 'Job not found', 404);
        }
      }
      const updated = await this.userRepo.update(
        id,
        data as Partial<UserProps>,
      );
      if (!updated) {
        throw new BusinessException('USER_NOT_FOUND', 'User not found', 404);
      }
      return updated;
    } catch (error) {
      if (error instanceof BusinessException) {
        throw error;
      }
      throw new BusinessException('INVALID_USER', 'Invalid user data', 400);
    }
  }

  async delete(id: string) {
    const existing = await this.userRepo.findById(id);
    if (!existing) {
      throw new BusinessException('USER_NOT_FOUND', 'User not found', 404);
    }
    await this.userRepo.delete(id);
    return { deleted: true };
  }
}
