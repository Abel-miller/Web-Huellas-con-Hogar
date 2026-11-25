import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Can } from '@nestjs/authorization';
import { createUserSchema, type CreateUser } from './users.schemas.js';
import { UsersPolicy } from './users.policy.js';
import { UsersService } from './users.service.js';

@ApiTags('Usuarios (panel)')
@ApiBearerAuth()
@Can(UsersPolicy, 'manage')
@Controller('admin/users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  list() {
    return this.users.list();
  }

  @Post()
  create(@Body({ schema: createUserSchema }) body: CreateUser) {
    return this.users.create(body);
  }
}
