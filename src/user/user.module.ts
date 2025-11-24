import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database';
import { UserRepository } from './user.repository';
import { IUserRepository } from './interfaces/user-repository.interface';

@Module({
  imports: [DatabaseModule],
  providers: [
    UserRepository,
    {
      provide: IUserRepository,
      useClass: UserRepository,
    },
  ],
  exports: [IUserRepository],
})
export class UserModule {}
