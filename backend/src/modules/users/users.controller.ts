import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from '@prisma/client';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Endpoint: GET /api/users?role=TECHNICIAN o /api/users?role=SUPPORT
  @Get()
  async getUsers(@Query('role') role?: Role) {
    return this.usersService.getUsersByRole(role);
  }
}