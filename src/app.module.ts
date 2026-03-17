import { Module } from '@nestjs/common';

import { UserModule } from './user/user.module';
import { PostModule } from './post/post.module';
import { ApiModule } from './api/api.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { User } from './entry/user.entity';
import { GlobalModule } from './global/global.module';
import { UserAuthToken } from './entry/user.auth.token.entity';
import { FollowRelationship } from './entry/follow.relationship.entity';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { CurrentUserInterceptor } from './interceptor/current-user/current-user.interceptor';
import { UnifiedResponseInterceptor } from './interceptor/unified-response/unified-response.interceptor';
import { UnifiedExceptionFilter } from './filter/unified-exception/unified-exception.filter';
import { Post } from './entry/post.entity';
import { S3Module } from 'nestjs-s3';
@Module({
  imports: [
    UserModule,
    PostModule,
    ApiModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('DATABASE_HOST'),
        port: +configService.get('DATABASE_PORT'),
        username: configService.get('DATABASE_USER'),
        password: configService.get('DATABASE_PASSWORD'),
        database: configService.get('DATABASE_NAME'),
        entities: [User, UserAuthToken,FollowRelationship,Post],
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    S3Module.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        config: {
          credentials: {
            accessKeyId: configService.getOrThrow('AWS_ACCESS_KEY_ID'),
            secretAccessKey: configService.getOrThrow('AWS_SECRET_ACCESS_KEY'),
          },
          region: configService.getOrThrow('AWS_DEFAULT_REGION'),
          //endpoint: configService.get('AWS_S3_ENDPOINT'),
          forcePathStyle: true,
          signatureVersion: 'v4',
        },
      }),
    }),
    
    GlobalModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: CurrentUserInterceptor, // Assuming you have a CurrentUserInterceptor
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: UnifiedResponseInterceptor, // Assuming you have a UnifiedResponseInterceptor
    },
     {
      provide: APP_FILTER,
      useClass: UnifiedExceptionFilter, // Assuming you have a UnifiedExceptionFilter
    },
    

  ],
 
})
export class AppModule { }
