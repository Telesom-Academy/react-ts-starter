import { useEffect, useState } from 'react'
import { fetchJson } from './fetchJson'

type FetchState<T> =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'success'; data: T }

// Loads JSON from a URL and tracks loading and error states.
// Pass null to skip the request (e.g. before the user has typed a search).
export function useFetch<T>(url: string | null): FetchState<T> {
  // Remember which URL the stored result belongs to
  const [result, setResult] = useState<{ url: string; state: FetchState<T> } | null>(null)

  useEffect(() => {
    if (url === null) return
    let ignore = false
    fetchJson<T>(url)
      .then((data) => {
        if (!ignore) setResult({ url, state: { status: 'success', data } })
      })
      .catch((err: unknown) => {
        const error = err instanceof Error ? err.message : 'Something went wrong'
        if (!ignore) setResult({ url, state: { status: 'error', error } })
      })
    // Ignore the response if the URL changes before it arrives
    return () => {
      ignore = true
    }
  }, [url])

  // A result for a different URL means the new request is still loading
  if (result === null || result.url !== url) return { status: 'loading' }
  return result.state
}
