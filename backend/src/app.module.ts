// src/app.module.ts
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { ChatModule } from './modules/chat/chat.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ClientsModule } from './modules/customers/customers.module';
import { NetworkModule } from './modules/network/network.module';
import { HomeModule } from './modules/home/home.module'; 
import { CryptoModule } from './common/crypto/crypto.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    CryptoModule,
    PrismaModule,
    ChatModule,
    TicketsModule,
    PaymentsModule,
    AuthModule,
    UsersModule,
    ClientsModule,
    NetworkModule,
    HomeModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}