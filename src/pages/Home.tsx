import { Link } from 'react-router'

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">React + TypeScript starter</h1>
      <p className="max-w-prose text-gray-600">
        This starter has routing, Tailwind and a typed data-fetching example already set up. Replace this page with
        your own project, and use the Shows page as a reference for loading data from an API.
      </p>
      <Link to="/shows" className="inline-block rounded-full bg-amber-500 px-5 py-2 font-semibold hover:bg-amber-600">
        See the example
      </Link>
    </section>
  )
}
