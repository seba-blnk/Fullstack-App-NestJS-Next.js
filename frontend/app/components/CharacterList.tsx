'use client'
import { useState } from 'react'
import CharacterCard from './CharacterCard'
import { Character } from '../types/character'

interface Props {
  initialPersonajes: Character[]
  initialHayMas: boolean
}

export default function CharacterList({ initialPersonajes, initialHayMas }: Props) {
  const [personajes, setPersonajes] = useState<Character[]>(initialPersonajes)
  const [busqueda, setBusqueda] = useState('')
  const [pagina, setPagina] = useState(1)
  const [hayMas, setHayMas] = useState(initialHayMas)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  const cargarMas = async () => {
    if (!hayMas || cargando) return
    setCargando(true)
    setError('')
    try {
      const siguientePagina = pagina + 1
      const res = await fetch(`http://localhost:3000/humanos?page=${siguientePagina}`)
      const data = await res.json()
      setPersonajes(prev => [...prev, ...(data.personajes ?? [])])
      setHayMas(data.hayMas)
      setPagina(siguientePagina)
    } catch (error) {
      setError('No se pudo cargar más personajes. Intenta de nuevo.')
    } finally {
      setCargando(false)
    }
  }

  const filtrados = personajes.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <>
      <input
        type="text"
        placeholder="Buscar personaje..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="w-full max-w-md mx-auto block mb-6 p-3 rounded-xl border border-gray-300 text-gray-700"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtrados.map(p => <CharacterCard key={p.id} character={p} />)}
      </div>

      {error && <p className="text-center text-red-500 mt-4">{error}</p>}

      {hayMas && (
        <div className="flex justify-center mt-8">
          <button
            onClick={cargarMas}
            disabled={cargando}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50"
          >
            {cargando ? 'Cargando...' : 'Cargar más'}
          </button>
        </div>
      )}
    </>
  )
}