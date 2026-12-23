import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link to="/" className="text-amber-700 hover:underline">Go home</Link>
    </section>
  )
}
