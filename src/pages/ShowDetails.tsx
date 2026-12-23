import { Link, useParams } from 'react-router'
import { ErrorMessage, Loading } from '../components/Status'
import { useFetch } from '../lib/useFetch'
import type { Show } from '../types'

// Strips the HTML tags TVmaze puts in summaries
const stripTags = (html: string) => html.replace(/<[^>]+>/g, '')

export default function ShowDetails() {
  const { id } = useParams()
  const result = useFetch<Show>(`https://api.tvmaze.com/shows/${id}`)

  if (result.status === 'loading') return <Loading />
  if (result.status === 'error') return <ErrorMessage message={result.error} />

  const show = result.data
  return (
    <article className="grid gap-6 sm:grid-cols-[240px_1fr]">
      {show.image && <img src={show.image.original} alt={`${show.name} poster`} className="w-full rounded-xl" />}
      <div className="space-y-3">
        <Link to="/shows" className="text-sm text-amber-700 hover:underline">← Back to search</Link>
        <h1 className="text-3xl font-bold">{show.name}</h1>
        <p className="text-gray-500">
          {show.premiered?.slice(0, 4) ?? 'Unknown year'} · Rating {show.rating.average ?? 'n/a'}
        </p>
        {show.summary && <p className="max-w-prose">{stripTags(show.summary)}</p>}
      </div>
    </article>
  )
}
