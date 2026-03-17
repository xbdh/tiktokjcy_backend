import { Body, Controller, Get, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/entry/user.entity';
import { LogInUserRequestDto } from 'src/dto/requestdto/logInUserReqestDto';
import { UserDto } from 'src/dto/user.dto';
import { Public } from 'src/decorator/public/public.decorator';
import { CurrentUser } from 'src/decorator/current-user/current-user.decorator';
import { FetchUserDetailsRequestDto } from 'src/dto/requestdto/fetchUserDetailsRequestDto';
import { FetchUserDetailsUrl, LogInUserUrl } from './api.endpoint.url';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateUserDetailsRequestDto } from 'src/dto/requestdto/updateUserDetailsRequestDto';
@Controller()
export class UserController {
    constructor( 
        private readonly userService: UserService ,
    ) {}

    @Get('/hello')
    @Public()
    Hello(): string {
        let permissions: Record<string, string[]> = {};
    
        return "Hello from UserController!";
    }
    
    // logInUser
    @Post(LogInUserUrl)
    @Public() // This endpoint is public, no authentication required
    async logInUser(@Body() logInUserDto: LogInUserRequestDto): Promise<UserDto> {
        console.log(logInUserDto);
        return this.userService.logInUser(logInUserDto);
    }

    // logOutUser
    @Post('/logOutUser')
    logOutUser(): string {
       return "user logged out successfully!";
    }

    // updateUserDetails
    @Post('/updateUserDetails')
    updateUserDetails(@CurrentUser() currentAuthUser: User,@Body() updateUserDetailsRequestDto: UpdateUserDetailsRequestDto): Promise<UserDto> {
       return this.userService.updateUserDetails(currentAuthUser, updateUserDetailsRequestDto);
    }

    // addUserLink
    @Post('/addUserLink')
    addUserLink(): string {
       return "user link added successfully!";
    }

    // deleteUserLink
    @Post('/deleteUserLink')
    deleteUserLink(): string {
       return "user link deleted successfully!";
    }

    // editUserLink
    @Post('/editUserLink')
    editUserLink(): string {
       return "user link edited successfully!";
    }
    // updateLastUsedAt
    @Post('/updateLastUsedAt')
    updateLastUsedAt(): string {
         return "user last used at updated successfully!";
     }

    // checkUsernameAvailability
     @Post('/checkUsernameAvailability')
     checkUsernameAvailability(): string {
         return "user username availability checked successfully!";
     }

   //   @Post('/findAll')
   //   async findAll(): Promise<User[]> {
   //       return this.userService.findAll();
   //   }

     @Get('/test')
       async test(@CurrentUser() user): Promise<string> {
          return 'Hello from UserController! Current User: ' + JSON.stringify(user);
      }
    @Post(FetchUserDetailsUrl)
    fetchUserDetails(@CurrentUser() currentAuthUser: User, @Body() fetchUserDetailsRequest: FetchUserDetailsRequestDto): Promise<UserDto> {
        return this.userService.fetchUserDetails(currentAuthUser,fetchUserDetailsRequest.userId);
    }
    // upload 
    @Post('/user/upload')
    async upload(): Promise<string> {
        // return this.userService.uploadTest();
        return "Upload endpoint hit";
    }
    //uploadFile
    @Post('/file/uploadFile')
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@CurrentUser() currentAuthUser: User ,@UploadedFile() file: Express.Multer.File): Promise<UserDto> {
      console.log(file);
        let url=  await this.userService.uploadProfilePhoto(file);
        let requestdto= new UpdateUserDetailsRequestDto();
        requestdto.profilePhoto=url;
        let ss = await this.userService.updateUserDetails(currentAuthUser, requestdto);
        console.log(ss);
        return ss;
    }

    
}
