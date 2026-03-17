import { Module} from '@nestjs/common';
import { GlobalService } from './global.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entry/user.entity';
import { UserAuthToken } from 'src/entry/user.auth.token.entity';
import { FollowRelationship } from 'src/entry/follow.relationship.entity';
import { Post } from 'src/entry/post.entity';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserAuthToken, FollowRelationship, Post]),
    ConfigModule,
  ],
  providers: [GlobalService],
  exports: [GlobalService],
})
export class GlobalModule {}
