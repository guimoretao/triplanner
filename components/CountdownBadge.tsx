'use client'

import { Trip } from '@/types'

interface CountdownBadgeProps {
  trip: Trip
}

function daysUntilDate(dateStr: string): number {
  const [year, month, day] = dateStr.split('-').map(Number)
  const target = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

function formatDateRange(startDate: string | undefined, endDate: string | undefined): string {
  if (!startDate || !endDate) return ''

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

export default function CountdownBadge({ trip }: CountdownBadgeProps) {
  if (trip.status === 'in-planning') {
    return (
      <div className="text-[11px] tracking-[0.2em] text-muted font-sans uppercase">
        In Planning — dates TBD
      </div>
    )
  }

  if (trip.status === 'completed') {
    const dateRange = formatDateRange(trip.startDate, trip.endDate)
    return (
      <div className="text-[11px] tracking-[0.2em] text-muted font-sans uppercase">
        Completed — {dateRange}
      </div>
    )
  }

  if (!trip.startDate) {
    return null
  }

  const daysLeft = daysUntilDate(trip.startDate)
  const dateRange = formatDateRange(trip.startDate, trip.endDate)

  if (trip.status === 'imminent' || daysLeft <= 30) {
    return (
      <div className="text-sm tracking-[0.1em] text-accent font-sans uppercase font-semibold">
        {daysLeft} day{daysLeft !== 1 ? 's' : ''} to departure
      </div>
    )
  }

  return (
    <div className="text-[11px] tracking-[0.2em] text-cream font-sans uppercase">
      {daysLeft} day{daysLeft !== 1 ? 's' : ''} to departure
    </div>
  )
}
