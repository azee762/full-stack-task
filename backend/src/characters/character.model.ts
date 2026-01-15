import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { CharacterStatus, CharacterGender } from '../generated/prisma/client';

registerEnumType(CharacterStatus, {
  name: 'CharacterStatus',
});

registerEnumType(CharacterGender, {
  name: 'CharacterGender',
});

@ObjectType()
export class Character {
  @Field(() => ID)
  id: string;

  @Field()
  image: string;

  @Field()
  name: string;

  @Field(() => CharacterStatus)
  status: CharacterStatus;

  @Field(() => CharacterGender)
  gender: CharacterGender;

  @Field()
  description: string;
}
