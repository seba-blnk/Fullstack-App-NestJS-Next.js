import CharacterList from './components/CharacterList'

export default async function Home() {
  try {
    const res = await fetch('http://localhost:3000/humanos')
    const data = await res.json()
    return (
      <main className="p-8 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Rick & Morty - Humanos</h1>
        <CharacterList initialPersonajes={data.personajes} initialHayMas={data.hayMas} />
      </main>
    )
  } catch (error) {
    return (
      <main className="p-8 bg-gray-100 min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-xl">No se pudo conectar con el servidor. Intenta más tarde.</p>
      </main>
    )
  }
}