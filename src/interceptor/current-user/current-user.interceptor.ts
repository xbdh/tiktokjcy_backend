import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { GlobalService } from 'src/global/global.service';
import { Reflector } from '@nestjs/core';
@Injectable()
export class CurrentUserInterceptor implements NestInterceptor {

  constructor(private readonly globalService: GlobalService, private readonly reflector: Reflector) {
    // Injecting GlobalService and Reflector to use their methods
  }
  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();

    const isPublic = this.reflector.get<boolean>('is_public', context.getHandler());
    
    if (isPublic) {
      return next.handle();
    }
    //console.log(request.headers);

    // fetch authToken from request headers
    const authToken = request.headers['auth-token'];
    if (!authToken) {
      // reject the request if no auth token is provided
      //console.warn('No auth token provided in the request headers');
      throw new Error('Unauthorized: No auth token provided'); // Throw an error if no auth token is present
      //return next.handle(); // If no auth token, just proceed
    }
    // Use GlobalService to fetch user details based on the auth token
    let user = await this.globalService.getUserFromAuthToken(authToken);
    if (user) {
      // If user is found, attach it to the request object
      request.user = user;
    } else {
      // If no user is found, you might want to handle it (e.g., throw an error or log it)
      //console.warn('No user found for the provided auth token');
      throw new Error('Unauthorized: Invalid auth token'); // Throw an error if the user is not found
    }

    return next.handle();
  }
}
