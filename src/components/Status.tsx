export function Loading() {
  return <p className="text-gray-500" role="status">Loading…</p>
}

export function ErrorMessage({ message }: { message: string }) {
  return (
    <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700" role="alert">
      {message}
    </p>
  )
}
