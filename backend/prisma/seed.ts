import { PrismaClient, CharacterStatus, CharacterGender } from '../src/generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import 'dotenv/config';

const dbPath = process.env.DATABASE_URL?.replace('file:', '') || './dev.db';
const adapter = new PrismaBetterSqlite3({ url: dbPath });
// @ts-ignore - Prisma 7 compatibility
const prisma = new PrismaClient({ adapter } as any);

const characters = [
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    name: 'Rick Sanchez',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A genius scientist with a drinking problem and a dark sense of humor. Known for interdimensional travel and inventing various gadgets.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    name: 'Morty Smith',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'Rick\'s anxious and easily influenced grandson. Often dragged into dangerous adventures against his will.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    name: 'Summer Smith',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.FEMALE,
    description: 'Morty\'s older sister. A typical teenager who sometimes joins in on the family\'s adventures.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
    name: 'Beth Smith',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.FEMALE,
    description: 'Rick\'s daughter and a horse surgeon. Struggles with her relationship with her father and her own identity.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
    name: 'Jerry Smith',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'Beth\'s husband and Rick\'s son-in-law. Often insecure and disapproves of Rick\'s influence on the family.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/20.jpeg',
    name: 'Ants in my Eyes Johnson',
    status: CharacterStatus.UNKNOWN,
    gender: CharacterGender.MALE,
    description: 'A salesman at an electronics store who claims to have ants in his eyes, making it difficult to see.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/21.jpeg',
    name: 'Aqua Morty',
    status: CharacterStatus.UNKNOWN,
    gender: CharacterGender.MALE,
    description: 'A water-based version of Morty from an aquatic dimension.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/22.jpeg',
    name: 'Aqua Rick',
    status: CharacterStatus.UNKNOWN,
    gender: CharacterGender.MALE,
    description: 'A water-based version of Rick from an aquatic dimension.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/23.jpeg',
    name: 'Arcade Alien',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.UNKNOWN,
    description: 'An alien who runs an arcade and challenges players to games.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/38.jpeg',
    name: 'Beth Smith',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.FEMALE,
    description: 'An alternate version of Beth from another dimension.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/47.jpeg',
    name: 'Birdperson',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'Rick\'s best friend, a humanoid bird from another planet. Known for his stoic personality and warrior skills.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/48.jpeg',
    name: 'Black Rick',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Rick from an alternate dimension with darker features.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/56.jpeg',
    name: 'Bootleg Portal Chemist Rick',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'A version of Rick who creates bootleg portal fluid, leading to dangerous consequences.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/57.jpeg',
    name: 'Borpocian',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.UNKNOWN,
    description: 'An alien species from the planet Borpoc.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/58.jpeg',
    name: 'Brad',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A character who appears in various episodes with different roles.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/59.jpeg',
    name: 'Brad Anderson',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'A character who met an unfortunate end in one of the adventures.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/60.jpeg',
    name: 'Calypso',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.FEMALE,
    description: 'A character with mystical powers and connections to ancient mythology.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/61.jpeg',
    name: 'Campaign Manager Morty',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Morty who works in politics as a campaign manager.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/62.jpeg',
    name: 'Canklanker Thom',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'A character who was involved in criminal activities.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/63.jpeg',
    name: 'Centaur',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A mythical creature with the upper body of a human and lower body of a horse.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/64.jpeg',
    name: 'Chris',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A regular human character who appears in various episodes.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/65.jpeg',
    name: 'Coach Feratu',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A vampire-like character who works as a coach.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/66.jpeg',
    name: 'Collector',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.UNKNOWN,
    description: 'A character who collects rare and unusual items from across dimensions.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/67.jpeg',
    name: 'Colossus',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A giant character with immense strength and size.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/68.jpeg',
    name: 'Commander Rick',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'A military version of Rick who leads troops in battle.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/69.jpeg',
    name: 'Concerto',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A musical character who performs concerts across dimensions.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/70.jpeg',
    name: 'Conroy',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'A character who met an untimely end during an adventure.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/71.jpeg',
    name: 'Cool Rick',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Rick known for his cool demeanor and style.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/72.jpeg',
    name: 'Cop Morty',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Morty who works as a police officer.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/73.jpeg',
    name: 'Cop Rick',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Rick who works in law enforcement.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/74.jpeg',
    name: 'Courier Flap',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.UNKNOWN,
    description: 'A character who delivers messages and packages across dimensions.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/75.jpeg',
    name: 'Cousin Nicky',
    status: CharacterStatus.DEAD,
    gender: CharacterGender.MALE,
    description: 'A family member who appears in one of the episodes.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/76.jpeg',
    name: 'Cowboy Morty',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Morty from a western-themed dimension.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/77.jpeg',
    name: 'Cowboy Rick',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.MALE,
    description: 'A version of Rick from a western-themed dimension.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/78.jpeg',
    name: 'Crab Spider',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.UNKNOWN,
    description: 'An alien creature that resembles a combination of a crab and spider.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/79.jpeg',
    name: 'Creepy Little Girl',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.FEMALE,
    description: 'A mysterious young girl with unsettling behavior.',
  },
  {
    image: 'https://rickandmortyapi.com/api/character/avatar/80.jpeg',
    name: 'Crocubot',
    status: CharacterStatus.ALIVE,
    gender: CharacterGender.UNKNOWN,
    description: 'A hybrid creature that is part crocodile and part robot.',
  },
];

async function main() {
  console.log('Seeding database...');

  for (const character of characters) {
    await prisma.character.create({
      data: character,
    });
  }

  console.log(`Seeded ${characters.length} characters`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
