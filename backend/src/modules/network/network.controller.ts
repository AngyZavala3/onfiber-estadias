// src/network/network.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { NetworkService } from './network.service';

@Controller('network')
export class NetworkController {
  constructor(private readonly networkService: NetworkService) {}

  @Get('status/:query')
  async getStatusByQuery(@Param('query') query: string) {
    return await this.networkService.getSimulatedMetricsByQuery(query);
  }
}