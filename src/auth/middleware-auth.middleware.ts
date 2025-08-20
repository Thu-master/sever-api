import {
  HttpException,
  HttpStatus,
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class MiddlewareAuthMiddleware implements NestMiddleware {
  async use(req: any, res: any, next: () => void) {
    let token = req.headers['authorization'];
    console.log(token);
    // if(!token){
    //   throw new HttpException('Token is requires', HttpStatus.UNAUTHORIZED);
    // }
    try{
      let decodedToken = await admin.auth().verifyIdToken(token);
      // if(!decodedToken){
      //   return new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
      // }
      req.user = decodedToken;
      next();
    }catch (error) {
      console.error('Error verifying token:', error);
      throw new HttpException(error.message, HttpStatus.UNAUTHORIZED);
    }

  }
}
