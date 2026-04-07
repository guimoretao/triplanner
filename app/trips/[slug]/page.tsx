'use client'

import { useState, useEffect } from 'react'
import { trips } from '@/data/trips'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import CountdownBadge from '@/components/CountdownBadge'
import TripNav from '@/components/TripNav'
import TripMap from '@/components/TripMap'
import Itinerary from '@/components/Itinerary'
import BudgetTable from '@/components/BudgetTable'
import AccommodationList from '@/components/AccommodationList'
import CalendarView from '@/components/CalendarView'
import LogisticsChecklist from '@/components/LogisticsChecklist'
import { Trip } from '@/types'

interface Props {
  params: { slug: string }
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

function calculateDurationDays(startDate: string | undefined, endDate: string | undefined): number {
  if (!startDate || !endDate) return 0

  const [startYear, startMonth, startDay] = startDate.split('-').map(Number)
  const [endYear, endMonth, endDay] = endDate.split('-').map(Number)

  const start = new Date(startYear, startMonth - 1, startDay)
  const end = new Date(endYear, endMonth - 1, endDay)

  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
}

export default function TripPageContent({ params }: Props) {
  const [editMode, setEditMode] = useState(false)
  const [subtitle, setSubtitle] = useState<string>('')
  const [notes, setNotes] = useState<string>('')
  const [mounted, setMounted] = useState(false)

  const trip = trips.find((t) => t.slug === params.slug)
  if (!trip) notFound()

  const storageKeySubtitle = `trip-${trip.slug}-subtitle`
  const storageKeyNotes = `trip-${trip.slug}-notes`

  useEffect(() => {
    setMounted(true)
    const savedSubtitle = localStorage.getItem(storageKeySubtitle)
    const savedNotes = localStorage.getItem(storageKeyNotes)

    setSubtitle(savedSubtitle || trip.subtitle)
    setNotes(savedNotes || '')
  }, [trip.slug, trip.subtitle, storageKeySubtitle, storageKeyNotes])

  const handleSubtitleChange = (newSubtitle: string) => {
    setSubtitle(newSubtitle)
    localStorage.setItem(storageKeySubtitle, newSubtitle)
  }

  const handleNotesChange = (newNotes: string) => {
    setNotes(newNotes)
    localStorage.setItem(storageKeyNotes, newNotes)
  }

  const handleResetEdits = () => {
    localStorage.removeItem(storageKeySubtitle)
    localStorage.removeItem(storageKeyNotes)
    setSubtitle(trip.subtitle)
    setNotes('')
    setEditMode(false)
  }

  if (!mounted) return null

  const dateRange = formatDateRange(trip.startDate, trip.endDate)
  const duration = calculateDurationDays(trip.startDate, trip.endDate)

  return (
    <main className="min-h-screen bg-ink">
      {/* Back nav */}
      <nav className="border-b border-wire px-6 sm:px-10 lg:px-16 py-5">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="text-[11px] tracking-[0.25em] text-muted hover:text-cream transition-colors font-sans uppercase"
          >
            ← Triplanner
          </Link>
        </div>
      </nav>

      {/* Edit mode banner */}
      {editMode && (
        <div className="border-b border-wire px-6 sm:px-10 lg:px-16 py-3 bg-surface">
          <div className="max-w-5xl mx-auto">
            <p className="text-[11px] tracking-[0.2em] text-muted font-sans uppercase">
              Edit mode — changes saved locally in your browser
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-wire px-6 sm:px-10 lg:px-16 pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <CountdownBadge trip={trip} />
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              className={`text-[11px] tracking-[0.3em] font-sans uppercase transition-colors duration-200 ${
                editMode ? 'text-accent' : 'text-muted'
              }`}
            >
              {editMode ? 'Done' : 'Edit'}
            </button>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal text-cream leading-none tracking-tight mb-4">
            {trip.title}
          </h1>

          {/* Editable subtitle */}
          {editMode ? (
            <textarea
              value={subtitle}
              onChange={(e) => handleSubtitleChange(e.target.value)}
              className="w-full text-base sm:text-lg text-muted font-sans leading-relaxed max-w-2xl mb-12 bg-transparent border-b border-accent/40 outline-none resize-none"
              rows={3}
            />
          ) : (
            <p className="text-base sm:text-lg text-muted font-sans leading-relaxed max-w-2xl mb-12">
              {subtitle}
            </p>
          )}

          {/* Meta */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6 border-t border-wire pt-8">
            {trip.startDate && trip.endDate && (
              <div>
                <p className="text-[10px] tracking-[0.2em] text-muted uppercase font-sans mb-2">
                  Dates
                </p>
                <p className="text-sm text-cream font-sans">{dateRange}</p>
              </div>
            )}

            {duration > 0 && (
              <div>
                <p className="text-[10px] tracking-[0.2em] text-muted uppercase font-sans mb-2">
                  Duration
                </p>
                <p className="text-sm text-cream font-sans">{duration} days</p>
              </div>
            )}

            <div>
              <p className="text-[10px] tracking-[0.2em] text-muted uppercase font-sans mb-2">
                {trip.countries.length === 1 ? 'Country' : 'Countries'}
              </p>
              <p className="text-sm text-cream font-sans">{trip.countries.join(' · ')}</p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.2em] text-muted uppercase font-sans mb-2">
                Tags
              </p>
              <div className="flex flex-wrap gap-x-2 gap-y-1">
                {trip.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="text-[11px] text-muted font-sans">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Map */}
      {trip.mapStops && trip.mapStops.length > 0 && (
        <TripMap mapStops={trip.mapStops} mapType={trip.mapType} />
      )}

      {/* Itinerary */}
      <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
        <div className="max-w-5xl mx-auto">
          <Itinerary itinerary={trip.itinerary} />
        </div>
      </section>

      {/* Budget & Accommodation */}
      <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Budget */}
            <div>
              <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">Budget</p>
              <BudgetTable budget={trip.budget} editMode={editMode} tripSlug={trip.slug} />
            </div>

            {/* Accommodation */}
            <div>
              <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">
                Accommodation
              </p>
              <AccommodationList accommodation={trip.accommodation} />
            </div>
          </div>
        </div>
      </section>

      {/* Calendar */}
      <CalendarView startDate={trip.startDate} endDate={trip.endDate} itinerary={trip.itinerary} />

      {/* Logistics */}
      <LogisticsChecklist logistics={trip.logistics} editMode={editMode} tripSlug={trip.slug} />

      {/* Trip Notes */}
      <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">Trip Notes</p>

          {editMode ? (
            <textarea
              value={notes}
              onChange={(e) => handleNotesChange(e.target.value)}
              placeholder="Add notes about your trip..."
              className="w-full p-4 bg-surface border border-wire text-cream font-sans text-sm leading-relaxed outline-none focus:border-accent/40 transition-colors"
              rows={6}
            />
          ) : (
            <p className="text-sm text-muted font-sans leading-relaxed">
              {notes || 'No notes yet'}
            </p>
          )}
        </div>
      </section>

      {/* Reset button */}
      {editMode && (
        <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-8">
          <div className="max-w-5xl mx-auto">
            <button
              onClick={handleResetEdits}
              className="text-[11px] tracking-[0.2em] text-muted hover:text-cream font-sans uppercase border border-muted hover:border-cream px-4 py-2 transition-colors duration-200"
            >
              Reset local edits
            </button>
          </div>
        </section>
      )}

      {/* Trip Navigation */}
      <TripNav trips={trips} currentSlug={trip.slug} />

      {/* Footer */}
      <footer className="border-t border-wire px-6 sm:px-10 lg:px-16 py-7">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-[11px] text-muted font-sans tracking-wide">
            Personal trip planning · All budgets in EUR · Distances in km
          </p>
          <Link
            href="/"
            className="text-[11px] text-muted/50 hover:text-muted transition-colors font-sans tracking-wide"
          >
            ← Back to all trips
          </Link>
        </div>
      </footer>
    </main>
  )
}

