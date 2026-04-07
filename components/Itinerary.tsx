'use client'

import { useState } from 'react'
import { ItineraryDay } from '@/types'

interface ItineraryProps {
  itinerary?: ItineraryDay[]
}

function getActivityEmoji(category: string): string {
  const emojis: Record<string, string> = {
    architecture: '🏛',
    food: '🍽',
    nature: '🌿',
    driving: '🚗',
    accommodation: '🏨',
    culture: '🎭',
    hiking: '🥾',
    beach: '🏖',
  }
  return emojis[category] || '•'
}

function formatDate(dateStr: string | undefined): string {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

export default function Itinerary({ itinerary }: ItineraryProps) {
  const [showAll, setShowAll] = useState(false)

  if (!itinerary || itinerary.length === 0) {
    return (
      <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">Itinerary</p>
          <p className="text-sm text-muted font-sans">Itinerary coming soon</p>
        </div>
      </section>
    )
  }

  const displayDays = showAll ? itinerary : itinerary.slice(0, 2)
  const hasMore = itinerary.length > 2

  return (
    <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-8">Itinerary</p>

        <div className="space-y-8">
          {displayDays.map((day) => (
            <div key={day.day} className="border-l border-wire pl-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-accent font-serif font-semibold mb-1">
                    Day {day.day}
                  </p>
                  {day.date && (
                    <p className="text-[12px] text-muted font-sans">{formatDate(day.date)}</p>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-cream font-serif mb-1">
                  {day.location}, {day.country}
                </p>
                {day.drivingKm && (
                  <p className="text-[12px] text-muted font-sans">🚗 {day.drivingKm} km</p>
                )}
              </div>

              <div className="space-y-3 mb-4">
                {day.activities.map((activity, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-lg shrink-0">{getActivityEmoji(activity.category)}</span>
                    <div className="flex-1">
                      <p className="text-sm text-cream font-sans">
                        <strong>{activity.title}</strong>
                        {activity.time && <span className="text-muted ml-2">({activity.time})</span>}
                      </p>
                      <p className="text-sm text-muted font-sans mt-1">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-wire/50">
                <p className="text-[12px] text-muted font-sans uppercase tracking-[0.1em]">
                  Overnight: {day.overnight}
                </p>
              </div>
            </div>
          ))}
        </div>

        {hasMore && !showAll && (
          <div className="mt-8 border-t border-wire pt-8">
            <button
              onClick={() => setShowAll(true)}
              className="text-[12px] text-accent font-sans uppercase tracking-[0.1em] hover:text-cream transition-colors"
            >
              Show all {itinerary.length} days
            </button>
          </div>
        )}

        {showAll && hasMore && (
          <div className="mt-8 border-t border-wire pt-8">
            <button
              onClick={() => setShowAll(false)}
              className="text-[12px] text-muted font-sans uppercase tracking-[0.1em] hover:text-accent transition-colors"
            >
              Show less
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
