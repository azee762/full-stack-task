interface CharacterCardProps {
  id: string;
  image: string;
  name: string;
  status: string;
  gender: string;
  description: string;
}

const STATUS_COLORS: Record<string, string> = {
  ALIVE: 'bg-green-100 text-green-800',
  DEAD: 'bg-red-100 text-red-800',
  UNKNOWN: 'bg-gray-100 text-gray-800',
};

const GENDER_COLORS: Record<string, string> = {
  MALE: 'bg-blue-100 text-blue-800',
  FEMALE: 'bg-pink-100 text-pink-800',
  UNKNOWN: 'bg-gray-100 text-gray-800',
};

export function CharacterCard({
  image,
  name,
  status,
  gender,
  description,
}: CharacterCardProps) {

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="relative w-full h-64 bg-gray-200">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://via.placeholder.com/300x400?text=No+Image';
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2 text-gray-900">{name}</h3>
        <div className="flex gap-2 mb-3 flex-wrap">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status] || STATUS_COLORS.UNKNOWN}`}>
            {status}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${GENDER_COLORS[gender] || GENDER_COLORS.UNKNOWN}`}>
            {gender}
          </span>
        </div>
        <p className="text-sm text-gray-600 line-clamp-3">{description}</p>
      </div>
    </div>
  );
}
