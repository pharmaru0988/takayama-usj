export type ItineraryType = 'transport' | 'activity' | 'food' | 'hotel' | 'shopping';

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  location: string;
  type: ItineraryType;
  description?: string;
  reservationCode?: string; // For booking IDs
  notes?: string[];
  tags?: string[]; // e.g., "Must Eat", "Reservation Required"
  googleMapsQuery?: string;
}

export interface DayItinerary {
  date: string;
  dayOfWeek: string;
  displayDate: string; // e.g., "10/28"
  city: string;
  items: ItineraryItem[];
}

export interface FlightInfo {
  airline: string;
  flightNumber: string;
  date: string;
  departs: {
    airport: string;
    time: string;
    terminal: string;
  };
  arrives: {
    airport: string;
    time: string;
    terminal: string;
  };
  seat?: string;
  bookingRef?: string;
}

export interface HotelInfo {
  name: string;
  dates: string;
  checkIn: string;
  address: string;
  notes?: string[];
}

export interface Expense {
  id: string;
  item: string;
  amount: number;
  currency: 'JPY' | 'TWD';
  date: string;
}
