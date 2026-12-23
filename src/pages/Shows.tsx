import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import Card from '../components/Card'
import { ErrorMessage, Loading } from '../components/Status'
import { useFetch } from '../lib/useFetch'
import type { SearchResult } from '../types'

export default function Shows() {
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('girls')
  const url = query ? `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}` : null
  const result = useFetch<SearchResult[]>(url)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setQuery(input.trim())
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Find a TV show</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="search" className="sr-only">Show name</label>
        <input
          id="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search by title"
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2"
        />
        <button className="rounded-lg bg-amber-500 px-4 py-2 font-semibold hover:bg-amber-600">Search</button>
      </form>

      {result.status === 'loading' && <Loading />}
      {result.status === 'error' && <ErrorMessage message={result.error} />}
      {result.status === 'success' && result.data.length === 0 && <p>No shows found for “{query}”.</p>}
      {result.status === 'success' && result.data.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {result.data.map(({ show }) => (
            <li key={show.id}>
              <Link to={`/shows/${show.id}`} className="block hover:opacity-90">
                <Card title={show.name} imageUrl={show.image?.medium}>
                  <p className="text-sm text-gray-500">{show.genres.join(', ') || 'No genre'}</p>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
