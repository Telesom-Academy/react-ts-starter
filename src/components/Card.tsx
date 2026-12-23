import type { ReactNode } from 'react'

type CardProps = {
  title: string
  imageUrl?: string | null
  children?: ReactNode
}

export default function Card({ title, imageUrl, children }: CardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {imageUrl ? (
        <img src={imageUrl} alt="" className="aspect-[3/4] w-full object-cover" />
      ) : (
        <div className="grid aspect-[3/4] w-full place-items-center bg-gray-100 text-gray-400">No image</div>
      )}
      <div className="p-4">
        <h3 className="font-semibold">{title}</h3>
        {children}
      </div>
    </article>
  )
}
