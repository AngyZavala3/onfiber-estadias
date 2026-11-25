// backend/src/modules/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  async login(username: string, pass: string) {
    // Limpiamos espacios
    const nombreBuscar = username ? username.trim() : '';

    // Buscar el usuario por nombre
    const usuario = await this.prisma.user.findFirst({
      where: {
        fullName: {
          equals: nombreBuscar,
          mode: 'insensitive',
        },
      },
    });

    // Validar si existe el usuario y si la contraseña coincide
    if (!usuario || usuario.password !== pass) {
      throw new UnauthorizedException('El usuario o la contraseña son incorrectos.');
    }

    // Retornar los datos del usuario si todo está bien
    return {
      message: 'Login exitoso',
      user: {
        id: usuario.id,
        fullName: usuario.fullName,
        role: usuario.role,
      },
    };
  }
}