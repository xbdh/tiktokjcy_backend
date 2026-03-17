import { GoneException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { log } from 'console';
import { promises } from 'dns';
import { InjectS3 } from 'nestjs-s3';
import type { S3 } from 'nestjs-s3';
import { LogInUserRequestDto } from 'src/dto/requestdto/logInUserReqestDto';
import { UpdateUserDetailsRequestDto } from 'src/dto/requestdto/updateUserDetailsRequestDto';
import { UserDto } from 'src/dto/user.dto';
import { FollowRelationship } from 'src/entry/follow.relationship.entity';
import { Post } from 'src/entry/post.entity';
import { User } from 'src/entry/user.entity';
import { GlobalService } from 'src/global/global.service';
import { Repository } from 'typeorm';


@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        @InjectRepository(FollowRelationship)
        private followRelationshipRepository: Repository<FollowRelationship>,
        @InjectS3() 
        private  s3: S3,
        private readonly globalService: GlobalService, // Injecting GlobalService to use its methods    
    ) { }

    // Define methods for user-related operations here
    // For example, methods to handle user login, logout, etc.
    async logInUser(logInUserDto: LogInUserRequestDto): Promise<UserDto> {
        console.log("LogInUserDto:", logInUserDto);

        // check if the user exists in the database
        let userEntity = await this.usersRepository.findOne({ where: { identity: logInUserDto.identity } });
        if (userEntity == null) {
            let newUserDto = new UserDto();
            let newUserEntity = new User();
            newUserEntity.fullname = this.globalService.cleanString(logInUserDto.fullname);
            newUserEntity.username = await this.globalService.generateUsername(newUserEntity.fullname);
            newUserEntity.identity = logInUserDto.identity;
            newUserEntity.device = logInUserDto.device; // Assuming device is part of the LogInUserDto
            newUserEntity.deviceToken = logInUserDto.deviceToken;

            await this.usersRepository.save(newUserEntity);

            let token = await this.globalService.generateUserAuthToken(newUserEntity);

            let uuserEntity = await this.globalService.prepareUserFullData(newUserEntity.id);

            Object.assign(newUserDto, uuserEntity);
            newUserDto.token = token;
            newUserDto.newRegister = true; // Indicating that this is a new registration

            console.log("New user registered:", newUserDto);
            return newUserDto; // Assign the newly created user to the user variable
        } else {

            userEntity.deviceToken = logInUserDto.deviceToken;
            userEntity.device = logInUserDto.device; // Assuming device is part of the LogInUserDto
            //user.fullname = logInUserDto.fullname;
            userEntity.loginMethod = logInUserDto.loginMethod;
            // Update the existing user in the database
            await this.usersRepository.save(userEntity);


            let userDto = new UserDto();
            Object.assign(userDto, userEntity);
            let token = await this.globalService.generateUserAuthToken(userEntity);
            userDto.token = token;
            userDto.newRegister = false; // Indicating that this is not a new registration

            console.log("Existing user logged in:", userDto);
            return userDto; // Return the existing user
        }
    }

    logOutUser(): string {
        return "User logged out successfully!";
    }

    async updateUserDetails(currentAuthUser :User ,updateUserDetailsRequestDto: UpdateUserDetailsRequestDto): Promise<UserDto>  {
       if(updateUserDetailsRequestDto.fullname){
        
       await this.usersRepository.update({id: currentAuthUser.id},{
            fullname: updateUserDetailsRequestDto.fullname
        });

       }
       if(updateUserDetailsRequestDto.profilePhoto){
        await this.usersRepository.update({id: currentAuthUser.id},{
            profilePhoto: updateUserDetailsRequestDto.profilePhoto
        });
       }
       if(updateUserDetailsRequestDto.username){
        await this.usersRepository.update({id: currentAuthUser.id},{
            username: updateUserDetailsRequestDto.username
        });
       }
      let userEntityFull =await this.globalService.prepareUserFullData(currentAuthUser.id);
        let userDto = new UserDto();
        Object.assign( userDto, userEntityFull);
        return userDto;
    }


    addUserLink(): string {
        return "user link added successfully!";
    }

    deleteUserLink(): string {
        return "user link deleted successfully!";
    }

    editUserLink(): string {
        return "user link edited successfully!";
    }

    updateLastUsedAt(){
        return "user last used at updated successfully!";
    }

    checkUsernameAvailability(): string {
        return "user username availability checked successfully!";
    }
    async findAll(): Promise<String> {
        return this.globalService.showGlobalMessage();
    }

    async test(): Promise<string> {
        return this.globalService.showGlobalMessage();
    }

    async fetchUserDetails(currentAuthUser :User,userId: string): Promise<UserDto> {
        console.log("Fetching details for userId:", userId);
        let dataUserEntity = await this.usersRepository.findOne({ where: { id: userId } });

        if (!dataUserEntity) {
            console.error("User not found for userId:", userId);
            throw new Error("User not found");
        }
        this.globalService.settleUserTotalPostLikesCount(dataUserEntity.id);
        this.globalService.settleFollowCount(dataUserEntity.id);

        let dataUserEntityfull = await this.globalService.prepareUserFullData(userId);
        if (!dataUserEntityfull) {
            console.error("User not found for userId:", userId);
            throw new Error("User not found");
        }
        let userDto = new UserDto();
        Object.assign(userDto, dataUserEntityfull);
    

        userDto.isFollowing = await this.followRelationshipRepository.findOne({
            where: {
                fromUserId: currentAuthUser.id,
                toUserId: userId
            }
        }) !== null;

        let followingRelationship1 = await this.followRelationshipRepository.findOne({
            where: {
                fromUserId: currentAuthUser.id,
                toUserId: userId
            }
        })!== null;
        let followingRelationship2 = await this.followRelationshipRepository.findOne({
            where: {
                fromUserId: userId,
                toUserId: currentAuthUser.id
            }
        })!== null;
        if (followingRelationship1 && followingRelationship2) {
            userDto.followStatus = 3; // followe each other
        }
        else if (followingRelationship1) {
            userDto.followStatus = 1; // i followed him
        }
        else if (followingRelationship2) {
            userDto.followStatus = 2; // he followed me
        }
        else {
            userDto.followStatus = 0; // Not following
        }

        return userDto;
    }

    async uploadTest(file: Express.Multer.File): Promise<string> {
        console.log("Bucket Name from Injection:", this.globalService.getBucketName());
        const bucketName = 'tiktokjcys3';
        const objectKey = file ? file.originalname : 'test-object.txt';
        const objectContent = file ? file.buffer : Buffer.from('This is a test object content');

        try {
            await this.s3.putObject({
                Bucket: bucketName,
                Key: objectKey,
                Body: objectContent,
            });

            console.log(`Object ${objectKey} uploaded to bucket ${bucketName}`);
            return `Object ${objectKey} uploaded to bucket ${bucketName}`;
        } catch (error) {
            console.error('Error uploading object:', error);
            throw new Error('Error uploading object');
        }
    }

     async uploadProfilePhoto(file: Express.Multer.File): Promise<string> {
        return this.globalService.saveFileandGetUrl(file);
    }

  
   

}
