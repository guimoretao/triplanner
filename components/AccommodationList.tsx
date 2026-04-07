import { Accommodation } from '@/types'

interface AccommodationListProps {
  accommodation?: Accommodation[]
}

function getStatusColor(status: string): string {
  switch (status) {
    case 'confirmed':
      return 'text-emerald-500'
    case 'to-book':
      return 'text-accent'
    case 'candidate':
      return 'text-muted'
    default:
      return 'text-muted'
  }
}

function getStatusBg(status: string): string {
  switch (status) {
    case 'confirmed':
      return 'bg-emerald-500/10'
    case 'to-book':
      return 'bg-accent/10'
    case 'candidate':
      return 'bg-muted/10'
    default:
      return 'bg-surface'
  }
}

function calculateNights(checkIn: string, checkOut: string): number {
  const [inYear, inMonth, inDay] = checkIn.split('-').map(Number)
  const [outYear, outMonth, outDay] = checkOut.split('-').map(Number)

  const start = new Date(inYear, inMonth - 1, inDay)
  const end = new Date(outYear, outMonth - 1, outDay)

  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
}

export default function AccommodationList({ accommodation }: AccommodationListProps) {
  if (!accommodation || accommodation.length === 0) {
    return (
      <div>
        <p className="text-sm text-muted font-sans">Accommodation not yet planned</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-wire">
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 pr-4">Name</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">City</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Check-in</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Check-out</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">/night</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Nights</th>
              <th className="text-left text-[10px] text-muted font-sans tracking-[0.1em] uppercase py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {accommodation.map((acc) => {
              const nights = calculateNights(acc.checkIn, acc.checkOut)
              const total = nights * acc.pricePerNight
              const statusColor = getStatusColor(acc.status)

              return (
                <tr key={acc.name} className="border-b border-wire hover:bg-surface/50 transition-colors">
                  <td className="text-sm text-cream font-sans py-4 pr-4">{acc.name}</td>
                  <td className="text-sm text-cream font-sans py-4 px-4">{acc.city}</td>
                  <td className="text-sm text-muted font-sans py-4 px-4">{acc.checkIn}</td>
                  <td className="text-sm text-muted font-sans py-4 px-4">{acc.checkOut}</td>
                  <td className="text-sm text-muted font-sans py-4 px-4">€{acc.pricePerNight}</td>
                  <td className="text-sm text-muted font-sans py-4 px-4">{nights}</td>
                  <td className={`text-sm font-sans py-4 px-4 ${statusColor}`}>{acc.status}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="sm:hidden space-y-4">
        {accommodation.map((acc) => {
          const nights = calculateNights(acc.checkIn, acc.checkOut)
          const total = nights * acc.pricePerNight
          const statusBg = getStatusBg(acc.status)
          const statusColor = getStatusColor(acc.status)

          return (
            <div key={acc.name} className={`border border-wire p-4 space-y-3 ${statusBg}`}>
              <div>
                <p className="text-sm text-cream font-serif font-semibold mb-1">{acc.name}</p>
                <p className="text-xs text-muted font-sans">{acc.city}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs border-t border-wire pt-3">
                <div>
                  <p className="text-muted font-sans mb-1">Check-in</p>
                  <p className="text-cream font-sans">{acc.checkIn}</p>
                </div>
                <div>
                  <p className="text-muted font-sans mb-1">Check-out</p>
                  <p className="text-cream font-sans">{acc.checkOut}</p>
                </div>
                <div>
                  <p className="text-muted font-sans mb-1">€/night</p>
                  <p className="text-cream font-sans">€{acc.pricePerNight}</p>
                </div>
                <div>
                  <p className="text-muted font-sans mb-1">Nights</p>
                  <p className="text-cream font-sans">{nights}</p>
                </div>
              </div>

              <div className="border-t border-wire pt-3">
                <p className={`text-xs font-sans uppercase tracking-[0.1em] ${statusColor}`}>{acc.status}</p>
              </div>

              {acc.notes && (
                <div className="border-t border-wire pt-3">
                  <p className="text-xs text-muted font-sans">{acc.notes}</p>
                </div>
              )}

              {acc.link && (
                <div>
                  <a
                    href={acc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-accent hover:text-cream transition-colors font-sans underline"
                  >
                    View booking
                  </a>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
