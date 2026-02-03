import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User, UserSchema } from './users.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { MangoUserRepository } from 'src/infrastructure/persistence/mongoose/user.repository.impl';
import { JobsModule } from 'src/jobs/jobs.module';

import { USER_REPOSITORY } from './user-repository.token';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema }
    ]),
    JobsModule,
  ],
  controllers: [UsersController],
  providers: [UsersService, {
    provide: USER_REPOSITORY,
    useClass: MangoUserRepository
  }]
})
export class UsersModule {}
