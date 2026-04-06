## Project
A personal trip planning website built by Guilherme, based in Nantes, France.

## Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Deployed on Vercel
- No database — content is hardcoded in TypeScript data files
- Maps: Leaflet.js or embedded Google Maps iframes

## Design Direction
Dark background (#0a0a0a or #0c0c0e). Serif headings (Playfair Display). Editorial layout — travel magazine, not travel app. Large photography-forward cards. Minimal navigation. Mobile-first. No gradients on white backgrounds, no rounded-xl, no purple. Subtle borders for separation, not shadows.

## Component Rules
- All TypeScript (.tsx)
- Tailwind only, no inline styles
- Typed props with interface at top of file
- Export default at bottom

## Content Rules
- Never use placeholder text — always use real trip data
- Budget always in EUR
- Dates in DD/MM/YYYY format
- Distances in km
- Prioritize: local food, architecture, natural landscape, hidden or underrated spots

## File Structure
/app
  /page.tsx              — homepage, trip index
  /trips/[slug]/page.tsx — individual trip page
/components
  /TripCard.tsx          — card for homepage grid
  /Itinerary.tsx         — day-by-day timeline component
  /BudgetTable.tsx       — budget breakdown component
  /RouteMap.tsx          — map component
/data
  /trips.ts              — all trip data as typed TypeScript objects
/types
  /index.ts              — Trip, Day, BudgetItem, Accommodation types

## Trips
- Balkans Road Trip — May 24 to June 16, 2026 (planned)
- Morocco — May 15–19, 2026 (planned)
- London + Dublin — April 23–28, 2026 (imminent)
- France Road Trip — August 2026 (in planning)

## Rules
- Components go in /components
- Pages go in /app (Next.js App Router)
- Commit after each major feature is complete
