import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {
  async verifyToken(token: string){
    try{
      const decodedToken = await admin.auth().verifyIdToken(token);
      if(!decodedToken) {
        return new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
      }
      return decodedToken;
    } catch (error) {
      console.error('Error verifying token:', error);
      throw new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
    }
  }
}
