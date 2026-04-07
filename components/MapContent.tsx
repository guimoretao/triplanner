'use client'

import { useEffect, useRef } from 'react'
import { MapStop } from '@/types'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface MapContentProps {
  mapStops: MapStop[]
  mapType: 'route' | 'cities'
}

// Fix Leaflet marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

export default function MapContent({ mapStops, mapType }: MapContentProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return

    // Calculate bounds from map stops
    const bounds = L.latLngBounds(mapStops.map((stop) => [stop.coordinates[0], stop.coordinates[1]]))
    const center = bounds.getCenter()

    // Initialize map
    mapInstance.current = L.map(mapContainer.current, {
      center: [center.lat, center.lng],
      zoom: 6,
      scrollWheelZoom: true,
    })

    // Add CartoDB Dark Matter tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
      maxZoom: 20,
    }).addTo(mapInstance.current)

    // Add markers and route
    const markers: L.CircleMarker[] = []
    const latlngs: L.LatLng[] = []

    mapStops.forEach((stop) => {
      const latlng = L.latLng(stop.coordinates[0], stop.coordinates[1])
      latlngs.push(latlng)

      // Custom marker styling
      const isHighlight = stop.isHighlight
      const marker = L.circleMarker(latlng, {
        radius: isHighlight ? 8 : 6,
        fillColor: isHighlight ? '#c4a882' : '#5e5b57',
        color: '#0c0c0e',
        weight: 2,
        opacity: 1,
        fillOpacity: 1,
      })

      // Popup content
      let popupContent = `<div class="text-xs"><strong>${stop.name}</strong>`
      if (stop.nights) {
        popupContent += `<br/>${stop.nights} night${stop.nights !== 1 ? 's' : ''}`
      }
      popupContent += '</div>'

      marker.bindPopup(popupContent)
      marker.addTo(mapInstance.current!)
      markers.push(marker)
    })

    // Draw route if mapType is 'route'
    if (mapType === 'route' && latlngs.length > 1) {
      L.polyline(latlngs, {
        color: '#c4a882',
        weight: 2,
        opacity: 0.7,
        dashArray: '5, 5',
      }).addTo(mapInstance.current)
    }

    // Fit bounds
    if (mapInstance.current && latlngs.length > 0) {
      mapInstance.current.fitBounds(L.latLngBounds(latlngs), { padding: [50, 50] })
    }

    return () => {
      // Cleanup on unmount
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [mapStops, mapType])

  return <div ref={mapContainer} className="h-[420px] sm:h-[280px] bg-surface" />
}
