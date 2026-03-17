import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class CheckheaderMiddleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {

    // send uppercase ,but  compare the header key to lowercase
    // check if header has the key HTTP_API_KEY
    // if (!req.headers['http_api_key']) {
    //   return res.status(400).json({
    //     status: 'error',
    //     message: 'HTTP_API_KEY header is missing',
    //   });
    // } else if (req.headers['http_api_key'] !== process.env.HTTP_API_KEY) {
    //   return res.status(401).json({
    //     status: 'error',
    //     message: 'Invalid HTTP_API_KEY',
    //   });
    // }
    next();
  }
}
