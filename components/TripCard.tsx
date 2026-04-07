import Link from 'next/link'
import { Trip, TripStatus } from '@/types'

interface TripCardProps {
  trip: Trip
  index: number
}

const statusConfig: Record<TripStatus, { label: string; className: string }> = {
  imminent: { label: 'Imminent', className: 'text-accent' },
  planned: { label: 'Planned', className: 'text-emerald-500' },
  'in-planning': { label: 'In Planning', className: 'text-muted' },
  completed: { label: 'Completed', className: 'text-muted' },
}

function formatDateRange(startDate: string | undefined, endDate: string | undefined, status: TripStatus): string {
  if (status === 'in-planning' || !startDate || !endDate) {
    if (startDate) {
      const [year, month] = startDate.split('-')
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      return months[parseInt(month) - 1] + ' ' + year
    }
    return 'Dates TBD'
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const [startYear, startMonth, startDay] = startDate.split('-')
  const [endYear, endMonth, endDay] = endDate.split('-')
  const startM = months[parseInt(startMonth) - 1]
  const endM = months[parseInt(endMonth) - 1]

  if (startMonth === endMonth && startYear === endYear) {
    return `${startDay}–${endDay} ${startM} ${startYear}`
  }

  return `${startDay} ${startM} → ${endDay} ${endM} ${startYear}`
}

function calculateDurationDays(startDate: string | undefined, endDate: string | undefined): number {
  if (!startDate || !endDate) return 0

  const [startYear, startMonth, startDay] = startDate.split('-').map(Number)
  const [endYear, endMonth, endDay] = endDate.split('-').map(Number)

  const start = new Date(startYear, startMonth - 1, startDay)
  const end = new Date(endYear, endMonth - 1, endDay)

  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
}

export default function TripCard({ trip, index }: TripCardProps) {
  const { label, className } = statusConfig[trip.status]
  const formattedDate = formatDateRange(trip.startDate, trip.endDate, trip.status)
  const duration = calculateDurationDays(trip.startDate, trip.endDate)
  const indexStr = String(index + 1).padStart(2, '0')

  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group block px-6 sm:px-10 lg:px-0 py-8 sm:py-12 border-b border-wire hover:no-underline transition-colors duration-200"
    >
      <div className="flex items-start justify-between mb-6">
        <span className="text-[11px] tracking-[0.25em] text-muted font-sans uppercase">
          {indexStr}
        </span>
        <span className={`text-[11px] tracking-[0.25em] uppercase font-sans ${className}`}>
          {label}
        </span>
      </div>

      <h2 className="font-serif text-[1.75rem] sm:text-3xl lg:text-4xl font-normal text-cream leading-tight mb-3 group-hover:text-accent transition-colors duration-200">
        {trip.title}
      </h2>

      <p className="text-sm text-muted font-sans leading-relaxed mb-6 line-clamp-2">
        {trip.subtitle}
      </p>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-muted font-sans">
          <span>{formattedDate}</span>
          {duration > 0 && (
            <>
              <span className="text-wire">·</span>
              <span>{duration} days</span>
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {trip.countries.map((country) => (
            <span
              key={country}
              className="text-[11px] text-cream/60 font-sans px-2 py-1 border border-wire rounded-sm"
            >
              {country}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
          {trip.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] text-muted/70 font-sans tracking-[0.08em] uppercase">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
