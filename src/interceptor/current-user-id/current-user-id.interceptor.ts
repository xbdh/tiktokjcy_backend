import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { GlobalService } from 'src/global/global.service';

@Injectable()
export class CurrentUserIdInterceptor implements NestInterceptor {
  constructor(private readonly globalService: GlobalService,
     private readonly reflector: Reflector) {
    // Injecting GlobalService and Reflector to use their methods
  }
  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {

    const request = context.switchToHttp().getRequest();

    const isPublic = this.reflector.get<boolean>('is_public', context.getHandler());
    if (isPublic) {
      return next.handle();
    }
   // console.log(request.headers);

    // fetch authToken from request headers
    const authToken = request.headers['auth-token'];
    //console.log('Auth Token:', authToken);
    if (!authToken) {
      // reject the request if no auth token is provided
      //console.warn('No auth token provided in the request headers');
      //return next.handle(); // If no auth token, just proceed
      throw new Error('Unauthorized: No auth token provided'); // Throw an error if no auth token is present
    }
    const user = await  this.globalService.getUserFromAuthToken(authToken);
    if (user) {
      request.user_id = user.id;
    }else {
      throw new Error('Unauthorized: Invalid auth token'); // Throw an error if the user is not found
    }
    return next.handle();
  }
}
