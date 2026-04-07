'use client'

import { useState } from 'react'
import { trips } from '@/data/trips'
import TripCard from '@/components/TripCard'
import AddTripModal from '@/components/AddTripModal'

function daysUntil(dateStr: string): number {
  const [year, month, day] = dateStr.split('-').map(Number)
  const target = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

function sortTrips() {
  return [...trips].sort((a, b) => {
    // Imminent first
    if (a.status === 'imminent' && b.status !== 'imminent') return -1
    if (b.status === 'imminent' && a.status !== 'imminent') return 1

    // Then planned by start date
    if (a.status === 'planned' && b.status === 'planned') {
      if (a.startDate && b.startDate) {
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      }
    }

    // Then in-planning and completed at end
    if (a.status === 'in-planning' && b.status !== 'in-planning') return 1
    if (b.status === 'in-planning' && a.status !== 'in-planning') return -1

    return 0
  })
}

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const sorted = sortTrips()
  const imminent = trips.find((t) => t.status === 'imminent')
  const countdown = imminent && imminent.startDate ? daysUntil(imminent.startDate) : null
  const upcoming = trips.filter(
    (t) => t.status !== 'completed' && t.status !== 'in-planning'
  ).length

  return (
    <main className="min-h-screen bg-ink">
      {/* Masthead */}
      <header className="border-b border-wire px-6 sm:px-10 lg:px-16 pt-16 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <h1 className="font-serif text-7xl sm:text-8xl lg:text-9xl font-normal text-cream leading-none tracking-tight mb-6">
            Triplanner
          </h1>

          <div className="border-t border-wire pt-8">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-sm">
                <p className="text-[11px] tracking-[0.3em] text-muted font-sans uppercase mb-4">
                  Guilherme Moretão · Nantes
                </p>
                <p className="text-sm text-muted font-sans leading-relaxed">
                  {upcoming} trip{upcoming !== 1 ? 's' : ''} ahead. Road trips, city breaks, and slow travel
                  across Europe and beyond.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start lg:items-end gap-6 lg:gap-8">
                {imminent && countdown !== null && (
                  <div>
                    <p className="text-[11px] tracking-[0.2em] text-muted font-sans uppercase mb-1">
                      Next departure
                    </p>
                    <p className="text-sm text-accent font-sans">
                      {imminent.title} in {countdown} day{countdown !== 1 ? 's' : ''}
                    </p>
                  </div>
                )}

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-[11px] tracking-[0.3em] text-accent font-sans uppercase hover:text-cream transition-colors duration-200 text-left lg:text-right"
                >
                  + Add trip
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Section label */}
      <div className="border-b border-wire px-6 sm:px-10 lg:px-16 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <p className="text-[11px] tracking-[0.3em] text-muted font-sans uppercase">
            Departures
          </p>
          <p className="text-[11px] tracking-[0.2em] text-muted font-sans uppercase">
            {trips.length} trips
          </p>
        </div>
      </div>

      {/* Grid */}
      <section className="px-6 sm:px-10 lg:px-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {sorted.map((trip, index) => (
              <div
                key={trip.slug}
                className={`border-b border-wire ${
                  index % 2 === 0 ? 'sm:border-r sm:border-r-wire' : ''
                }`}
              >
                <TripCard trip={trip} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-wire px-6 sm:px-10 lg:px-16 py-8">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[11px] text-muted font-sans tracking-wide">
            Personal trip planning · All budgets in EUR · Distances in km
          </p>
        </div>
      </footer>

      {/* Add Trip Modal */}
      <AddTripModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  )
}
