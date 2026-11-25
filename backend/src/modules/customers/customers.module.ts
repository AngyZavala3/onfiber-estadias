import { Module } from '@nestjs/common';
import { ClientsController } from './customers.controller';
import { ClientsService } from './customers.service';
import { ClientContractService } from './services/client-contract.service';
import { ClientContractCreationService } from './services/client-contract-creation.service';
import { ClientContractUpdateService } from './services/client-contract-update.service';
import { PrismaModule } from '../../prisma/prisma.module'; 

@Module({
  imports: [PrismaModule],
  controllers: [ClientsController],
  providers: [
    ClientsService,
    ClientContractService,
    ClientContractCreationService,
    ClientContractUpdateService,
  ],
  exports: [ClientsService],
})
export class ClientsModule {}