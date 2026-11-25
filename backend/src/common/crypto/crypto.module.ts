// crypto.module.ts
import { Module, Global } from '@nestjs/common';
import { CryptoService } from './crypto.service';

@Global() // Permite usarlo en cualquier parte de la app sin re-importar
@Module({
  providers: [CryptoService],
  exports: [CryptoService],
})
export class CryptoModule {}