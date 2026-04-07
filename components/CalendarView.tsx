'use client'

import { ItineraryDay } from '@/types'

interface CalendarViewProps {
  startDate?: string
  endDate?: string
  itinerary?: ItineraryDay[]
}

function parseDate(dateStr: string): { year: number; month: number; day: number } {
  const [year, month, day] = dateStr.split('-').map(Number)
  return { year, month, day }
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate()
}

function firstDayOfMonth(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay()
}

function getMonthName(month: number): string {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  return months[month - 1]
}

function isDateInRange(year: number, month: number, day: number, startDate: string, endDate: string): boolean {
  const currentDate = new Date(year, month - 1, day)
  const [startYear, startMonth, startDay] = startDate.split('-').map(Number)
  const [endYear, endMonth, endDay] = endDate.split('-').map(Number)
  const start = new Date(startYear, startMonth - 1, startDay)
  const end = new Date(endYear, endMonth - 1, endDay)

  return currentDate >= start && currentDate <= end
}

function isFirstDay(year: number, month: number, day: number, startDate: string): boolean {
  const [startYear, startMonth, startDay] = startDate.split('-').map(Number)
  return year === startYear && month === startMonth && day === startDay
}

function isLastDay(year: number, month: number, day: number, endDate: string): boolean {
  const [endYear, endMonth, endDay] = endDate.split('-').map(Number)
  return year === endYear && month === endMonth && day === endDay
}

function getLocationForDay(itinerary: ItineraryDay[] | undefined, year: number, month: number, day: number): string | null {
  if (!itinerary) return null

  const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  const dayData = itinerary.find((d) => d.date === dateStr)
  return dayData ? dayData.location : null
}

export default function CalendarView({ startDate, endDate, itinerary }: CalendarViewProps) {
  if (!startDate || !endDate) {
    return (
      <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">Calendar</p>
          <p className="text-sm text-muted font-sans">Dates not confirmed yet</p>
        </div>
      </section>
    )
  }

  const start = parseDate(startDate)
  const end = parseDate(endDate)

  const months: { year: number; month: number }[] = []
  let current = { ...start }

  while (current.year < end.year || (current.year === end.year && current.month <= end.month)) {
    months.push({ ...current })
    current.month++
    if (current.month > 12) {
      current.month = 1
      current.year++
    }
  }

  return (
    <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-8">Calendar</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {months.map((m) => (
            <div key={`${m.year}-${m.month}`}>
              <h3 className="text-sm font-serif text-cream mb-4">
                {getMonthName(m.month)} {m.year}
              </h3>

              <div className="space-y-3">
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-[10px] text-muted font-sans text-center h-6 flex items-center justify-center">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDayOfMonth(m.year, m.month) }).map((_, i) => (
                    <div key={`empty-${i}`} className="h-8" />
                  ))}

                  {Array.from({ length: daysInMonth(m.year, m.month) }).map((_, i) => {
                    const day = i + 1
                    const inRange = isDateInRange(m.year, m.month, day, startDate, endDate)
                    const isFirst = isFirstDay(m.year, m.month, day, startDate)
                    const isLast = isLastDay(m.year, m.month, day, endDate)
                    const location = getLocationForDay(itinerary, m.year, m.month, day)

                    const bgClass = inRange ? 'bg-accent' : 'bg-surface'
                    const textClass = inRange ? 'text-ink' : 'text-cream'
                    const label = isFirst ? 'Arrival' : isLast ? 'Departure' : null

                    return (
                      <div
                        key={day}
                        className={`h-8 flex items-center justify-center rounded text-[11px] font-sans cursor-default group relative ${bgClass} ${textClass} transition-colors`}
                        title={location ? `${location}` : ''}
                      >
                        {day}
                        {label && (
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-surface border border-wire px-2 py-1 rounded text-[9px] text-cream whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {label}
                            {location && <div className="text-muted text-[8px]">{location}</div>}
                          </div>
                        )}
                        {location && !label && (
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-surface border border-wire px-2 py-1 rounded text-[9px] text-cream whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                            {location}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
