import { Injectable } from '@nestjs/common';
import { ClientContractCreationService } from './client-contract-creation.service';
import { ClientContractUpdateService } from './client-contract-update.service';
import { CreateClientContractData, UpdateClientContractData } from './client-contract.types';

@Injectable()
export class ClientContractService {
  constructor(
    private readonly creationService: ClientContractCreationService,
    private readonly updateService: ClientContractUpdateService,
  ) {}

  create(data: CreateClientContractData) {
    return this.creationService.create(data);
  }

  update(id: number, data: UpdateClientContractData) {
    return this.updateService.update(id, data);
  }
}
