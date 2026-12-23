# React + TypeScript starter

The starting point for **Project 2** (week 10). React 19, TypeScript, Vite, Tailwind CSS and React Router are already set up, with a small example that loads data from an API.

## Use it

1. On GitHub, click **Use this template** → **Create a new repository** (or fork it).
2. Clone your copy and run it:

```bash
git clone https://github.com/<you>/<your-project>.git
cd <your-project>
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Type-checks with `tsc`, then builds to `dist/` |
| `npm run preview` | Serves the built `dist/` folder |
| `npm run lint` | Lints with oxlint |

## What's inside

```
src/
├── main.tsx            # routes: /, /shows, /shows/:id, and a 404 page
├── index.css           # Tailwind import
├── types.ts            # types for the API data (Show, SearchResult)
├── lib/
│   ├── fetchJson.ts    # typed fetch helper: fetchJson<T>(url)
│   └── useFetch.ts     # hook with loading / error / success states
├── components/
│   ├── Layout.tsx      # header, nav, footer; pages render in <Outlet />
│   ├── Card.tsx        # typed props example
│   └── Status.tsx      # Loading and ErrorMessage
└── pages/
    ├── Home.tsx
    ├── Shows.tsx       # search form + list from the TVmaze API
    ├── ShowDetails.tsx # dynamic route using useParams
    └── NotFound.tsx
```

## Making it yours

- Replace `Home.tsx` with your project's home page.
- Add a type in `types.ts` for every kind of data your API returns. Open the API URL in your browser to see the JSON.
- Copy the pattern in `Shows.tsx`: call `useFetch<YourType>(url)`, then show loading, error, empty and success states.
- Add routes in `main.tsx`.
- Delete the example pages when you no longer need them.

## TypeScript rules for Project 2

- No `any`. If you don't know a type yet, use `unknown` and narrow it.
- Type every component's props.
- `npm run build` must pass with no errors before you submit.

## Deploy to Vercel

1. Push your repo to GitHub.
2. On [vercel.com](https://vercel.com/), **Add New → Project**, import the repo, and keep the defaults (Vite is detected).
3. Because this is a single-page app with client-side routes, the included `vercel.json` sends every path to `index.html`.

## Resources

- [react.dev: Using TypeScript](https://react.dev/learn/typescript)
- [React TypeScript cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [React Router docs](https://reactrouter.com/)
- [Tailwind CSS docs](https://tailwindcss.com/docs)
- [TVmaze API](https://www.tvmaze.com/api)
