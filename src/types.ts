// Types describe the shape of your data. Add one for every kind of thing your app shows.

export type Show = {
  id: number
  name: string
  genres: string[]
  premiered: string | null
  rating: { average: number | null }
  image: { medium: string; original: string } | null
  summary: string | null
}

export type SearchResult = {
  score: number
  show: Show
}
