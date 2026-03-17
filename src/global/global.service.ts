import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { error } from 'console';
import { UserAuthToken } from 'src/entry/user.auth.token.entity';
import { User } from 'src/entry/user.entity';
import { Repository } from 'typeorm';
import sha256 from 'crypto-js/sha256';
import { FollowRelationship } from 'src/entry/follow.relationship.entity';
import { Post } from 'src/entry/post.entity';
import { ConfigService } from '@nestjs/config';
import { InjectS3 } from 'nestjs-s3';
import type { S3 } from 'nestjs-s3';
@Injectable()
export class GlobalService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        @InjectRepository(UserAuthToken)
        private userAuthTokenRepository: Repository<UserAuthToken>,

        @InjectRepository(FollowRelationship)
        private followRelationshipRepository: Repository<FollowRelationship>,

        @InjectRepository(Post)
        private postsRepository: Repository<Post>,

        // inject config service to access env variables if needed
        private readonly configService: ConfigService,

          @InjectS3() 
                private  s3: S3,
    ) { }

    getBucketName(): string {
        return this.configService.getOrThrow<string>('AWS_BUCKET');
    }

    async showGlobalMessage(): Promise<string> {
        try {
            const users = await this.usersRepository.find();
            console.log('Users:', users);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
        return "This is a global service message!";
    }

    cleanString(s: string): string {

        //str_replace(array('<', '>', '{', '}', '[', ']', '`'), '', $string);
        // above is a PHP function to remove certain characters from a string 
        // implementing a similar function in TypeScript
        return s.replace(/<|>|{|}|\[|\]|`/g, '');
    }

    async generateUsername(fullname: string): Promise<string> {
        // Generate a username by cleaning the string and appending a random number


        // remove spaces and prepare characters from the fullname
        const cleanedName = fullname.replace(' ', '').toLowerCase();

        // // Generate a random token and append it to the base username

        // Check if the generated username already exists

        // Repeat until a unique username is found
        let username = `${cleanedName}_${Math.floor(Math.random() * 1000)}`;
        let userExists = await this.usersRepository.findOne({ where: { username } });
        while (userExists) {
            username = `${cleanedName}_${Math.floor(Math.random() * 1000)}`;
            userExists = await this.usersRepository.findOne({ where: { username } });
        }
        return username;
    }

    async generateUserAuthToken(user: User): Promise<UserAuthToken> {
        await this.userAuthTokenRepository.delete({ userId: user.id });
        const token = new UserAuthToken();
        token.userId = user.id;
        token.authToken = this.encryptString(user.identity + Date.now().toString());
        await this.userAuthTokenRepository.save(token);
        return token;
    }

    private encryptString(data: string): string {
        return sha256(data).toString();
    }

    async prepareUserFullData(id: string): Promise<User | null> {
        return this.usersRepository.findOne({ where: { id } });
    }

    async getUserFromAuthToken(authToken: string): Promise<User | null> {

        const userAuthToken = await this.userAuthTokenRepository.findOne({ where: { authToken } });
        if (userAuthToken) {
            return this.usersRepository.findOne({ where: { id: userAuthToken.userId } });
        }
        return null;

    }

    // Settle the total post likes count for a user
    async settleUserTotalPostLikesCount(userId: string) {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (user) {
            const posts = await this.postsRepository.find({ where: { userId } });
            user.totalPostLikesCount = posts.reduce((total, post) => total + (post.likes || 0), 0);
            await this.usersRepository.save(user);
        }
    }

    // Settle the follower and following counts for a user
    async settleFollowCount(userId: string) {
        const user = await this.usersRepository.findOne({ where: { id: userId } });
        if (user) {
            user.followingCount = await this.followRelationshipRepository.count({ where: { fromUserId: userId } });
            user.followerCount = await this.followRelationshipRepository.count({ where: { toUserId: userId } });
            await this.usersRepository.save(user);
        }
    }

    async saveFileandGetUrl(file: Express.Multer.File): Promise<string> {
        const bucketName = 'tiktokjcys3';
        const objectKey = 'avatar/' + (file ? file.originalname : 'test-object.txt');
        const objectContent = file ? file.buffer : Buffer.from('This is a test object content');

        try {
            await this.s3.putObject({
                Bucket: bucketName,
                Key: objectKey,
                Body: objectContent,
            });

            console.log(`Object ${objectKey} uploaded to bucket ${bucketName}`);
            return `https://tiktokjcys3.s3.us-west-2.amazonaws.com/${objectKey}`;
        } catch (error) {
            console.error('Error uploading object:', error);
            throw new Error('Error uploading object');
        }


}

    
}

