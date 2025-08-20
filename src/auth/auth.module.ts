import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { MiddlewareAuthMiddleware } from './middleware-auth.middleware';

@Module({
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule implements NestModule {
  configure(consumer: MiddlewareConsumer): any {
    consumer.apply(MiddlewareAuthMiddleware)
      .forRoutes('*'
      // path: 'product',
      // method: RequestMethod.GET,
    );
  }
}
