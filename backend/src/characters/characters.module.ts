import { Module } from '@nestjs/common';
import { CharactersResolver } from './characters.resolver';
import { CharactersService } from './characters.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  providers: [CharactersResolver, CharactersService, PrismaService],
})
export class CharactersModule {}
