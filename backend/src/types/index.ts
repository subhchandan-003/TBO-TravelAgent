// Intent Extraction Types
export interface TravelerDemographic {
  adults: number;
  children: number;
  seniors: number;
  infants: number;
}

export interface TravelIntent {
  id: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  nights: number;
  travelers: TravelerDemographic;
  budget: {
    currency: string;
    total: number;
    perPerson?: number;
  };
  preferences: {
    vibe?: string[];
    activities?: string[];
    accommodation?: string[];
    pace?: "relaxed" | "moderate" | "fast";
    dietaryRestrictions?: string[];
  };
  constraints?: string[];
  flexibilityFlags?: {
    flexibleDates: boolean;
    flexibleDestination: boolean;
    flexibleBudget: boolean;
  };
}

// Package Bundle Types
export interface FlightSegment {
  id: string;
  from: string;
  to: string;
  departure: Date;
  arrival: Date;
  airline: string;
  flightNumber: string;
  duration: number; // in minutes
  stops: number;
  cabin: "economy" | "premium-economy" | "business" | "first";
  price: number;
  tax: number;
}

export interface HotelOccupancy {
  room: string;
  adults: number;
  children: number;
}

export interface HotelSegment {
  id: string;
  name: string;
  destination: string;
  checkIn: Date;
  checkOut: Date;
  nights: number;
  category: "budget" | "mid-range" | "premium" | "luxury";
  rooms: HotelOccupancy[];
  price: number;
  tax: number;
  amenities?: string[];
  rating?: number;
}

export interface TransferSegment {
  id: string;
  from: string;
  to: string;
  type: "airport-hotel" | "hotel-airport" | "sightseeing" | "custom";
  vehicle: string;
  date: Date;
  time: string;
  price: number;
  capacity: number;
}

export interface ActivitySegment {
  id: string;
  name: string;
  destination: string;
  category: string;
  date: Date;
  duration: number; // in hours
  price: number;
  includes?: string[];
  maxParticipants?: number;
}

export interface TravelBundle {
  id: string;
  intentId: string;
  name: string;
  description: string;
  flights: FlightSegment[];
  hotels: HotelSegment[];
  transfers: TransferSegment[];
  activities: ActivitySegment[];
  pricing: {
    subtotal: number;
    taxes: number;
    total: number;
    breakdown: {
      flights: number;
      hotels: number;
      transfers: number;
      activities: number;
    };
  };
  confidence: number; // 0-100, how well bundle matches intent
  explainability: string; // "Why this bundle" explanation
  createdAt: Date;
  lastModified: Date;
}

export interface BundleCustomization {
  bundleId: string;
  changes: {
    swapFlight?: string; // flightId
    swapHotel?: string; // hotelId
    addActivity?: string[]; // activityIds
    removeActivity?: string[];
    lockItems?: string[]; // item IDs to lock
  };
  recalculatedBundle: TravelBundle;
}

// Quote Types
export interface QuoteContext {
  bundleId: string;
  agentMarkup: number; // percentage
  clientName: string;
  clientEmail: string;
  validUntil: Date;
  includeInsurance: boolean;
}

export interface TravelQuote {
  id: string;
  quoteNumber: string;
  context: QuoteContext;
  bundle: TravelBundle;
  agentMarkup: {
    percentage: number;
    amount: number;
  };
  finalPrice: number;
  inclusions: string[];
  exclusions: string[];
  cancellationPolicy: string;
  paymentTerms: string;
  status: "draft" | "sent" | "approved" | "rejected" | "booked";
  createdAt: Date;
  validUntil: Date;
  pdfUrl?: string;
}

// Booking Types
export interface TravelerDetails {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  nationality: string;
  passportNumber: string;
  passportExpiry: Date;
  email: string;
  phone: string;
  type: "adult" | "child" | "infant" | "senior";
}

export interface Booking {
  id: string;
  bookingReference: string;
  quoteId: string;
  bundleId: string;
  status: "confirmed" | "pending" | "cancelled" | "completed";
  travelers: TravelerDetails[];
  totalPrice: number;
  paidAmount: number;
  remainingAmount: number;
  paymentStatus: "unpaid" | "partial" | "completed" | "refunded";
  bookingDate: Date;
  departureDate: Date;
  returnDate: Date;
  documents: {
    pnr?: string;
    eTickets?: string[];
    hotelVouchers?: string[];
    transferVouchers?: string[];
    insuranceCertificate?: string;
  };
}

// Post-Trip Types
export interface ItineraryEvent {
  id: string;
  type: "flight" | "hotel-checkin" | "hotel-checkout" | "activity" | "transfer" | "alert";
  time: Date;
  title: string;
  details: string;
  location?: string;
  confirmationNumber?: string;
}

export interface TripFolder {
  bookingId: string;
  itinerary: ItineraryEvent[];
  checklists: {
    pretrip: string[];
    attrip: string[];
    posttrip: string[];
  };
  documents: {
    name: string;
    url: string;
    type: string;
  }[];
  alerts: {
    id: string;
    type: "flight-delay" | "schedule-change" | "disruption" | "reminder";
    message: string;
    severity: "info" | "warning" | "critical";
    createdAt: Date;
    resolved: boolean;
  }[];
  supportStatus: "automated" | "escalated" | "supported-by-agent";
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: Date;
}
