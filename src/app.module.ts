import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { SupabaseService } from './supabase/supabase.service';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ProductModule, AuthModule, ],
  controllers: [AppController],
  providers: [AppService, SupabaseService],
})
export class AppModule {}
