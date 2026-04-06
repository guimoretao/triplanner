export type TripStatus = "planned" | "imminent" | "in-planning" | "completed";

export interface BudgetItem {
  category: string;
  amount: number; // EUR
  notes?: string;
}

export interface Accommodation {
  name: string;
  city: string;
  checkIn: string; // DD/MM/YYYY
  checkOut: string; // DD/MM/YYYY
  pricePerNight?: number; // EUR
  notes?: string;
}

export interface Day {
  date: string; // DD/MM/YYYY
  location: string;
  description: string;
  highlights?: string[];
  distanceKm?: number;
}

export interface Trip {
  slug: string;
  title: string;
  status: TripStatus;
  startDate: string; // DD/MM/YYYY
  endDate: string; // DD/MM/YYYY
  durationDays: number;
  countries: string[];
  baseLocation?: string;
  route?: string[];
  summary: string;
  budget?: {
    total: number;
    breakdown: BudgetItem[];
  };
  accommodations?: Accommodation[];
  itinerary?: Day[];
  tags: string[];
}
