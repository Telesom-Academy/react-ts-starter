import { NavLink, Outlet } from 'react-router'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-semibold text-amber-700' : 'text-gray-600 hover:text-gray-900'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <NavLink to="/" className="text-xl font-bold">
            My<span className="text-amber-600">App</span>
          </NavLink>
          <nav aria-label="Main">
            <ul className="flex gap-6">
              <li><NavLink to="/" end className={linkClass}>Home</NavLink></li>
              <li><NavLink to="/shows" className={linkClass}>Shows</NavLink></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500">
        Built with React, TypeScript and Tailwind
      </footer>
    </div>
  )
}
