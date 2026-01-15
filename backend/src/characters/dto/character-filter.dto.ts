import { InputType, Field, registerEnumType } from '@nestjs/graphql';
import { CharacterStatus, CharacterGender } from '../../generated/prisma/client';

registerEnumType(CharacterStatus, {
  name: 'CharacterStatus',
});

registerEnumType(CharacterGender, {
  name: 'CharacterGender',
});

@InputType()
export class CharacterFilterInput {
  @Field(() => CharacterStatus, { nullable: true })
  status?: CharacterStatus;

  @Field(() => CharacterGender, { nullable: true })
  gender?: CharacterGender;

  @Field({ nullable: true })
  search?: string;
}
