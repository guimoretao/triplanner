export type TripStatus = 'imminent' | 'planned' | 'in-planning' | 'completed'
export type ActivityCategory = 'architecture' | 'food' | 'nature' | 'driving' | 'accommodation' | 'culture' | 'hiking' | 'beach'

export interface Activity {
  time?: string
  title: string
  description: string
  category: ActivityCategory
}

export interface ItineraryDay {
  day: number
  date?: string
  location: string
  country: string
  drivingKm?: number
  overnight: string
  activities: Activity[]
}

export interface BudgetItem {
  category: string
  estimated: number
  notes?: string
}

export interface Accommodation {
  name: string
  city: string
  checkIn: string
  checkOut: string
  pricePerNight: number
  status: 'confirmed' | 'to-book' | 'candidate'
  link?: string
  notes?: string
}

export interface MapStop {
  name: string
  coordinates: [number, number]
  nights?: number
  isHighlight?: boolean
}

export interface LogisticsItem {
  item: string
  done: boolean
  priority: 'high' | 'normal'
}

export interface Trip {
  slug: string
  title: string
  subtitle: string
  status: TripStatus
  coverImage?: string
  countries: string[]
  tags: string[]
  startDate?: string
  endDate?: string
  mapType: 'route' | 'cities'
  mapStops: MapStop[]
  itinerary?: ItineraryDay[]
  budget?: {
    items: BudgetItem[]
    currency: 'EUR'
    notes?: string
  }
  accommodation?: Accommodation[]
  logistics?: {
    documents: LogisticsItem[]
    packing: LogisticsItem[]
    notes?: string
  }
}
