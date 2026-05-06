import { Character } from '../types/character'

interface Props {
  character: Character
}

export default function CharacterCard({ character }: Props) {
  const vivo = character.estado === 'Alive'

  return (
    <div className="bg-white rounded-xl p-4 flex flex-col items-center hover:shadow-lg cursor-pointer">
      <img src={character.imagen} alt={character.nombre} className="w-24 h-24 rounded-full" />
      <p className="font-semibold mt-2 text-gray-800">{character.nombre}</p>
      <p className="text-sm text-gray-500">{character.origen}</p>
      <div className="flex items-center gap-1 mt-2">
        <div className={`w-3 h-3 rounded-full ${vivo ? 'bg-green-500' : 'bg-red-500'}`} />
        <span className="text-sm text-gray-600">
          {character.estado === 'Alive' ? 'Vivo' : character.estado === 'Dead' ? 'Muerto' : 'Desconocido'}
        </span>
      </div>
    </div>
  )
}