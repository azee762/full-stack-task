import { Resolver, Query, Args } from '@nestjs/graphql';
import { NotFoundException } from '@nestjs/common';
import { CharactersService } from './characters.service';
import { Character } from './character.model';
import { CharacterFilterInput } from './dto/character-filter.dto';

@Resolver(() => Character)
export class CharactersResolver {
  constructor(private readonly charactersService: CharactersService) {}

  @Query(() => [Character], { name: 'characters' })
  async getCharacters(
    @Args('filters', { nullable: true }) filters?: CharacterFilterInput,
  ) {
    return this.charactersService.findAll(filters);
  }

  @Query(() => Character, { name: 'character', nullable: true })
  async getCharacter(@Args('id') id: string) {
    const character = await this.charactersService.findOne(id);
    if (!character) {
      throw new NotFoundException(`Character with id ${id} not found`);
    }
    return character;
  }
}
