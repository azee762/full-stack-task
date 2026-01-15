'use client';

import { useQuery } from '@tanstack/react-query';
import { useQueryStates, parseAsString } from 'nuqs';
import { graphqlClient } from '@/lib/graphql-client';
import { GET_CHARACTERS } from '@/lib/queries';
import { CharacterCard } from '@/components/CharacterCard';
import { CharacterFilters } from '@/components/CharacterFilters';

interface Character {
  id: string;
  image: string;
  name: string;
  status: string;
  gender: string;
  description: string;
}

interface CharactersResponse {
  characters: Character[];
}

export default function Home() {
  const [filters] = useQueryStates(
    {
      status: parseAsString,
      gender: parseAsString,
      search: parseAsString,
    },
    { shallow: false }
  );

  const { data, isLoading, error } = useQuery<CharactersResponse>({
    queryKey: ['characters', filters],
    queryFn: async () => {
      try {
        const filterParams: Record<string, string> = {};
        if (filters.status) filterParams.status = filters.status;
        if (filters.gender) filterParams.gender = filters.gender;
        if (filters.search) filterParams.search = filters.search;

        return await graphqlClient.request<CharactersResponse>(GET_CHARACTERS, {
          filters: Object.keys(filterParams).length > 0 ? filterParams : undefined,
        });
      } catch (err: any) {
        const errorMessage = err?.response?.errors?.[0]?.message || err?.message || 'Failed to fetch characters';
        throw new Error(errorMessage);
      }
    },
    retry: 1,
  });

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Character Management
        </h1>
        <p className="text-gray-600">
          Browse and filter through a collection of characters
        </p>
      </div>

      <CharacterFilters />

      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading characters...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded mb-4">
          <p className="font-medium">Error loading characters</p>
          <p className="text-sm mt-1">
            {error instanceof Error ? error.message : 'Unknown error occurred'}
          </p>
        </div>
      )}

      {data && (
        data.characters.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600 text-lg">No characters found matching your filters.</p>
          </div>
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Found {data.characters.length} character{data.characters.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data.characters.map((character) => (
                <CharacterCard key={character.id} {...character} />
              ))}
            </div>
          </>
        )
      )}
    </main>
  );
}
