'use client'

import { useEffect, useRef, useState } from 'react'

interface AddTripModalProps {
  isOpen: boolean
  onClose: () => void
}

const TEMPLATE = `{
  slug: 'trip-name-here',
  title: 'Trip Name',
  subtitle: 'One sentence describing the trip.',
  status: 'in-planning',
  countries: ['Country1'],
  tags: ['ROAD TRIP'],
  mapType: 'route',
  mapStops: [
    { name: 'City', coordinates: [lat, lng], nights: 1 },
  ],
  // Add when ready:
  // startDate: '2026-00-00',
  // endDate: '2026-00-00',
  // itinerary: [],
  // budget: { currency: 'EUR', items: [] },
  // accommodation: [],
  // logistics: { documents: [], packing: [] },
}`

export default function AddTripModal({ isOpen, onClose }: AddTripModalProps) {
  const [copied, setCopied] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape)
      return () => window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TEMPLATE)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
      onClick={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className="bg-[#111113] border border-[#1e1e22] w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-sm"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#5e5b57] hover:text-[#f0ebe4] transition-colors text-2xl font-light"
        >
          ×
        </button>

        {/* Content */}
        <div className="p-8 sm:p-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#f0ebe4] mb-2">
            Add a New Trip
          </h2>

          <p className="text-sm text-[#5e5b57] font-sans mb-8">
            Copy the template below into /data/trips.ts, fill in your details, and the trip page generates automatically.
          </p>

          {/* Code block */}
          <div className="bg-[#0c0c0e] border border-[#1e1e22] p-6 mb-6 overflow-x-auto">
            <pre className="font-mono text-[12px] text-[#f0ebe4] leading-relaxed whitespace-pre-wrap break-words">
              {TEMPLATE}
            </pre>
          </div>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="text-[11px] tracking-[0.2em] font-sans uppercase px-5 py-3 border border-[#c4a882] text-[#c4a882] hover:bg-[#c4a882]/10 transition-colors duration-200"
          >
            {copied ? 'Copied!' : 'Copy to Clipboard'}
          </button>
        </div>
      </div>
    </div>
  )
}
