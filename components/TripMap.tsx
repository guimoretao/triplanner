'use client'

import dynamic from 'next/dynamic'
import { MapStop } from '@/types'

interface TripMapProps {
  mapStops: MapStop[]
  mapType: 'route' | 'cities'
}

const MapContent = dynamic(
  () => import('./MapContent'),
  { ssr: false, loading: () => <div className="bg-surface border border-wire h-[420px] sm:h-[280px] flex items-center justify-center"><p className="text-muted text-sm">Loading map...</p></div> }
)

export default function TripMap({ mapStops, mapType }: TripMapProps) {
  if (!mapStops || mapStops.length === 0) {
    return null
  }

  return (
    <section className="border-b border-wire px-6 sm:px-10 lg:px-16 py-12">
      <div className="max-w-5xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] text-muted uppercase font-sans mb-7">Map</p>
        <div className="border border-wire overflow-hidden">
          <MapContent mapStops={mapStops} mapType={mapType} />
        </div>
      </div>
    </section>
  )
}
