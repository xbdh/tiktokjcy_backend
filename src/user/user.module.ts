import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { CheckheaderMiddleware } from 'src/middleware/checkheader/checkheader.middleware';
import { Type } from 'class-transformer';
import { User } from 'src/entry/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GlobalModule } from 'src/global/global.module';
import { FollowRelationship } from 'src/entry/follow.relationship.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User,FollowRelationship]), GlobalModule], // Import TypeOrmModule if you have entities to manage
  controllers: [UserController],
  providers: [UserService]
})
export class UserModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CheckheaderMiddleware)
      .forRoutes(UserController);
  }
  // This module can be extended with additional configurations or providers if needed

}
