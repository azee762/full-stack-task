import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CharacterStatus, CharacterGender, Prisma } from '../generated/prisma/client';
import { CharacterFilterInput } from './dto/character-filter.dto';

@Injectable()
export class CharactersService {
  constructor(private prisma: PrismaService) {}

  async findAll(filters?: CharacterFilterInput) {
    const where: Prisma.CharacterWhereInput = {};

    if (filters?.status) where.status = filters.status;
    if (filters?.gender) where.gender = filters.gender;
    
    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search } },
        { description: { contains: filters.search } },
      ];
    }

    return this.prisma.character.findMany({
      where,
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.character.findUnique({
      where: { id },
    });
  }
}
