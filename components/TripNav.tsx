import Link from 'next/link'
import { Trip } from '@/types'

interface TripNavProps {
  trips: Trip[]
  currentSlug: string
}

export default function TripNav({ trips, currentSlug }: TripNavProps) {
  const currentIndex = trips.findIndex((t) => t.slug === currentSlug)

  if (currentIndex === -1) return null

  const prevIndex = currentIndex === 0 ? trips.length - 1 : currentIndex - 1
  const nextIndex = currentIndex === trips.length - 1 ? 0 : currentIndex + 1

  const prevTrip = trips[prevIndex]
  const nextTrip = trips[nextIndex]

  return (
    <nav className="border-t border-wire px-6 sm:px-10 lg:px-16 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={`/trips/${prevTrip.slug}`}
            className="text-sm text-muted hover:text-cream transition-colors font-sans flex items-center gap-2 group"
          >
            <span className="text-wire group-hover:text-cream transition-colors">←</span>
            <span className="text-[11px] tracking-[0.1em] uppercase">{prevTrip.title}</span>
          </Link>

          <span className="text-[10px] text-wire font-sans uppercase tracking-[0.1em]">
            {currentIndex + 1} / {trips.length}
          </span>

          <Link
            href={`/trips/${nextTrip.slug}`}
            className="text-sm text-muted hover:text-cream transition-colors font-sans flex items-center gap-2 group justify-end"
          >
            <span className="text-[11px] tracking-[0.1em] uppercase">{nextTrip.title}</span>
            <span className="text-wire group-hover:text-cream transition-colors">→</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
