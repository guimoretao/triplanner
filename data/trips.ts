/**
 * TRIP DATA
 *
 * To add a new trip:
 * 1. Create a new Trip object with all required fields (slug, title, subtitle, status, countries, tags, mapType, mapStops)
 * 2. Use 'imminent' | 'planned' | 'in-planning' | 'completed' for status
 * 3. Dates must be in YYYY-MM-DD format for startDate/endDate
 * 4. MapStops coordinates are [latitude, longitude]
 * 5. All budget amounts must be in EUR
 * 6. Follow activity category types: architecture | food | nature | driving | accommodation | culture | hiking | beach
 *
 * See the template at the bottom of this file for reference.
 */

import { Trip } from '@/types'

export const trips: Trip[] = [
  {
    slug: 'london-dublin',
    title: 'London + Dublin',
    subtitle: 'Two capitals in five days — Borough Market and the Book of Kells.',
    status: 'imminent',
    countries: ['England', 'Ireland'],
    tags: ['CITY BREAK', 'CULTURE', 'MUSEUMS', 'ARCHITECTURE'],
    startDate: '2026-04-23',
    endDate: '2026-04-28',
    mapType: 'cities',
    mapStops: [
      {
        name: 'London',
        coordinates: [51.5074, -0.1278],
        nights: 3,
      },
      {
        name: 'Dublin',
        coordinates: [53.3498, -6.2603],
        nights: 2,
      },
    ],
    itinerary: [
      {
        day: 1,
        date: '2026-04-23',
        location: 'London',
        country: 'England',
        overnight: 'London',
        activities: [
          {
            title: 'Arrive London Heathrow, check in',
            description: 'Accommodation, afternoon',
            category: 'accommodation',
          },
          {
            title: 'Borough Market for dinner',
            description: 'Neal\'s Yard Dairy, Monmouth Coffee, St John Bread & Wine',
            category: 'food',
            time: 'Evening',
          },
        ],
      },
      {
        day: 2,
        date: '2026-04-24',
        location: 'London',
        country: 'England',
        overnight: 'London',
        activities: [
          {
            title: 'Tower of London',
            description: 'Book in advance, Yeoman Warder tour',
            category: 'culture',
            time: 'Morning',
          },
          {
            title: 'Walk Tower Bridge, Bermondsey Street for lunch',
            description: 'Local food and exploration',
            category: 'food',
            time: 'Midday',
          },
          {
            title: 'Tate Modern + walk Bankside',
            description: 'Architecture and contemporary art',
            category: 'architecture',
            time: 'Afternoon',
          },
        ],
      },
      {
        day: 3,
        date: '2026-04-25',
        location: 'London',
        country: 'England',
        overnight: 'London',
        activities: [
          {
            title: 'Shoreditch — Brick Lane, Columbia Road area',
            description: 'Street art and alternative culture',
            category: 'culture',
            time: 'Morning',
          },
          {
            title: 'Sir John Soane\'s Museum',
            description: 'Free entry, remarkable collection',
            category: 'architecture',
            time: 'Afternoon',
          },
          {
            title: 'Soho dinner',
            description: 'Evening dining and nightlife',
            category: 'food',
            time: 'Evening',
          },
        ],
      },
      {
        day: 4,
        date: '2026-04-26',
        location: 'Dublin',
        country: 'Ireland',
        drivingKm: 0,
        overnight: 'Dublin',
        activities: [
          {
            title: 'Fly London → Dublin',
            description: 'Morning flight',
            category: 'driving',
            time: 'Morning',
          },
          {
            title: 'Book of Kells + Trinity College Library',
            description: 'Book in advance, essential cultural site',
            category: 'culture',
            time: 'Afternoon',
          },
          {
            title: 'Grafton Street area, Kehoe\'s pub',
            description: 'Evening exploration and local atmosphere',
            category: 'culture',
            time: 'Evening',
          },
        ],
      },
      {
        day: 5,
        date: '2026-04-27',
        location: 'Dublin',
        country: 'Ireland',
        overnight: 'Dublin',
        activities: [
          {
            title: 'Kilmainham Gaol',
            description: 'Essential visit, historical significance',
            category: 'culture',
            time: 'Morning',
          },
          {
            title: 'Phoenix Park walk',
            description: 'Nature and outdoor exploration',
            category: 'nature',
            time: 'Afternoon',
          },
          {
            title: 'Temple Bar area, Fade Street Social',
            description: 'Dinner away from tourist traps',
            category: 'food',
            time: 'Evening',
          },
        ],
      },
      {
        day: 6,
        date: '2026-04-28',
        location: 'Dublin',
        country: 'Ireland',
        overnight: 'Departing',
        activities: [
          {
            title: 'Morning free, fly home',
            description: 'Afternoon departure',
            category: 'driving',
            time: 'Afternoon',
          },
        ],
      },
    ],
    budget: {
      currency: 'EUR',
      items: [
        { category: 'Flights', estimated: 180 },
        { category: 'Accommodation London', estimated: 280, notes: '3 nights' },
        { category: 'Accommodation Dublin', estimated: 160, notes: '2 nights' },
        { category: 'Food & drink', estimated: 200 },
        { category: 'Transport local', estimated: 60 },
        { category: 'Activities & entry fees', estimated: 80 },
      ],
      notes: 'Total estimated: €960',
    },
    accommodation: [
      {
        name: 'citizenM London Shoreditch',
        city: 'London',
        checkIn: '2026-04-23',
        checkOut: '2026-04-26',
        pricePerNight: 120,
        status: 'to-book',
      },
      {
        name: 'Generator Hostel Dublin',
        city: 'Dublin',
        checkIn: '2026-04-26',
        checkOut: '2026-04-28',
        pricePerNight: 80,
        status: 'to-book',
      },
    ],
    logistics: {
      documents: [
        { item: 'Passport', done: true, priority: 'high' },
        { item: 'Flight London confirmed', done: true, priority: 'high' },
        { item: 'Flight Dublin confirmed', done: true, priority: 'high' },
        { item: 'Tower of London booked', done: false, priority: 'high' },
        { item: 'Book of Kells booked', done: false, priority: 'high' },
        { item: 'Kilmainham Gaol booked', done: false, priority: 'normal' },
      ],
      packing: [
        { item: 'Rain jacket', done: false, priority: 'high' },
        { item: 'Good walking shoes', done: false, priority: 'high' },
        { item: 'Camera', done: false, priority: 'normal' },
        { item: 'Power adapter UK', done: false, priority: 'high' },
      ],
    },
  },
  {
    slug: 'morocco',
    title: 'Morocco',
    subtitle: 'Five days based in Marrakech — medina, Jardin Majorelle, and a day trip to Safi.',
    status: 'planned',
    countries: ['Morocco'],
    tags: ['CULTURE', 'FOOD', 'ARCHITECTURE', 'MEDINA'],
    startDate: '2026-05-15',
    endDate: '2026-05-19',
    mapType: 'cities',
    mapStops: [
      {
        name: 'Marrakech',
        coordinates: [31.6295, -7.9811],
        nights: 4,
        isHighlight: true,
      },
      {
        name: 'Casablanca',
        coordinates: [33.5731, -7.5898],
        nights: 0,
      },
      {
        name: 'Safi',
        coordinates: [32.2994, -9.2372],
        nights: 0,
      },
    ],
    budget: {
      currency: 'EUR',
      items: [
        { category: 'Flights', estimated: 140 },
        { category: 'Accommodation (Riad)', estimated: 240, notes: '4 nights @ €60/night' },
        { category: 'Food', estimated: 120 },
        { category: 'Transport', estimated: 40 },
        { category: 'Activities', estimated: 60 },
      ],
      notes: 'Total: €600',
    },
    accommodation: [
      {
        name: 'Riad Al-Ghazlan',
        city: 'Marrakech',
        checkIn: '2026-05-15',
        checkOut: '2026-05-19',
        pricePerNight: 60,
        status: 'candidate',
        notes: 'Strong candidate — good reviews, medina location',
      },
    ],
  },
  {
    slug: 'balkans-road-trip',
    title: 'Balkans Road Trip',
    subtitle: 'Three weeks driving from Zagreb to Podgorica — seven countries, one car.',
    status: 'planned',
    countries: ['Slovenia', 'Croatia', 'Bosnia & Herzegovina', 'Serbia', 'Montenegro', 'North Macedonia', 'Albania'],
    tags: ['ROAD TRIP', 'NATURE', 'ARCHITECTURE', 'DRIVING', 'BALKANS'],
    startDate: '2026-05-24',
    endDate: '2026-06-16',
    mapType: 'route',
    mapStops: [
      {
        name: 'Zagreb',
        coordinates: [45.815, 15.9819],
        nights: 1,
      },
      {
        name: 'Ljubljana',
        coordinates: [46.0569, 14.5058],
        nights: 2,
        isHighlight: true,
      },
      {
        name: 'Plitvice Lakes',
        coordinates: [44.8654, 15.582],
        nights: 1,
      },
      {
        name: 'Split',
        coordinates: [43.5081, 16.4402],
        nights: 2,
        isHighlight: true,
      },
      {
        name: 'Mostar',
        coordinates: [43.3438, 17.8078],
        nights: 1,
        isHighlight: true,
      },
      {
        name: 'Sarajevo',
        coordinates: [43.8563, 18.4131],
        nights: 2,
      },
      {
        name: 'Belgrade',
        coordinates: [44.7866, 20.4489],
        nights: 2,
      },
      {
        name: 'Kotor',
        coordinates: [42.4247, 18.7712],
        nights: 2,
        isHighlight: true,
      },
      {
        name: 'Shkodër',
        coordinates: [42.0683, 19.5126],
        nights: 1,
      },
      {
        name: 'Tirana',
        coordinates: [41.3275, 19.8187],
        nights: 2,
      },
      {
        name: 'Ohrid',
        coordinates: [41.1231, 20.8016],
        nights: 2,
        isHighlight: true,
      },
      {
        name: 'Podgorica',
        coordinates: [42.4304, 19.2594],
        nights: 1,
      },
    ],
    budget: {
      currency: 'EUR',
      items: [
        { category: 'Flights (Nantes→Zagreb, Podgorica→Nantes)', estimated: 280 },
        { category: 'Car rental 24 days', estimated: 720 },
        { category: 'Fuel', estimated: 320 },
        { category: 'Accommodation 24 nights', estimated: 840, notes: 'avg €35/night' },
        { category: 'Food', estimated: 600 },
        { category: 'Activities & entry fees', estimated: 200 },
        { category: 'Misc & buffer', estimated: 300 },
      ],
      notes: 'Car rental Zagreb→Podgorica, one-way fee included in estimate. Total estimated: €2881-3361',
    },
  },
  {
    slug: 'france-road-trip',
    title: 'France Road Trip',
    subtitle: 'Return from Portugal — Porto to Nantes via Salamanca, Madrid, Barcelona, and Paris.',
    status: 'in-planning',
    countries: ['Portugal', 'Spain', 'France'],
    tags: ['ROAD TRIP', 'CULTURE', 'FOOD', 'CITIES'],
    startDate: '2026-08-01',
    endDate: '2026-08-31',
    mapType: 'route',
    mapStops: [
      {
        name: 'Porto',
        coordinates: [41.1579, -8.6291],
        nights: 0,
      },
      {
        name: 'Vimioso',
        coordinates: [41.5803, -6.5268],
        nights: 1,
      },
      {
        name: 'Salamanca',
        coordinates: [40.9701, -5.6635],
        nights: 1,
      },
      {
        name: 'Madrid',
        coordinates: [40.4168, -3.7038],
        nights: 2,
        isHighlight: true,
      },
      {
        name: 'Barcelona',
        coordinates: [41.3851, 2.1734],
        nights: 2,
        isHighlight: true,
      },
      {
        name: 'Paris',
        coordinates: [48.8566, 2.3522],
        nights: 1,
      },
      {
        name: 'Nantes',
        coordinates: [47.2184, -1.5536],
        nights: 0,
      },
    ],
  },
]

/*
 * TEMPLATE: To add a new trip, copy and modify this template:
 *
 * {
 *   slug: 'unique-identifier',
 *   title: 'Trip Title',
 *   subtitle: 'Short one-sentence description.',
 *   status: 'planned' | 'imminent' | 'in-planning' | 'completed',
 *   countries: ['Country1', 'Country2'],
 *   tags: ['TAG1', 'TAG2', 'TAG3'],
 *   startDate: '2026-MM-DD',
 *   endDate: '2026-MM-DD',
 *   mapType: 'route' | 'cities',
 *   mapStops: [
 *     {
 *       name: 'City Name',
 *       coordinates: [latitude, longitude],
 *       nights?: number,
 *       isHighlight?: boolean,
 *     },
 *   ],
 *   itinerary?: [
 *     {
 *       day: 1,
 *       date: '2026-MM-DD',
 *       location: 'City',
 *       country: 'Country',
 *       drivingKm?: number,
 *       overnight: 'City Name',
 *       activities: [
 *         {
 *           time?: 'Morning',
 *           title: 'Activity Title',
 *           description: 'Activity description',
 *           category: 'architecture' | 'food' | 'nature' | 'driving' | 'accommodation' | 'culture' | 'hiking' | 'beach',
 *         },
 *       ],
 *     },
 *   ],
 *   budget?: {
 *     currency: 'EUR',
 *     items: [
 *       { category: 'Category', estimated: 100, notes?: 'notes' },
 *     ],
 *     notes?: 'Total or other notes',
 *   },
 *   accommodation?: [
 *     {
 *       name: 'Hotel Name',
 *       city: 'City',
 *       checkIn: '2026-MM-DD',
 *       checkOut: '2026-MM-DD',
 *       pricePerNight: 100,
 *       status: 'confirmed' | 'to-book' | 'candidate',
 *       link?: 'https://...',
 *       notes?: 'Notes about accommodation',
 *     },
 *   ],
 *   logistics?: {
 *     documents: [
 *       { item: 'Document Name', done: false, priority: 'high' | 'normal' },
 *     ],
 *     packing: [
 *       { item: 'Item Name', done: false, priority: 'high' | 'normal' },
 *     ],
 *     notes?: 'General logistics notes',
 *   },
 * }
 */
