# TBO TravelAgent™ - Technical Architecture

## System Overview

TBO TravelAgent is a modular B2B travel assistant that orchestrates the complete travel lifecycle:
**Intent → Bundling → Customization → Quoting → Booking → Post-Trip Management**

---

## Architecture Layers

### 1. **Intent Extraction Layer**
**Module:** `IntentExtractor`

- Parses natural language queries into structured travel intent
- Extracts: destination, dates, travelers, budget, preferences, constraints
- **MVP approach:** Regex + entity recognition (upgradeable to OpenAI/LLM integration)

**Inputs:** Natural language query  
**Outputs:** `TravelIntent` object

---

### 2. **Dynamic Bundling Layer**
**Module:** `BundleGenerator`

- Generates 3-5 travel package bundles from a single intent
- Combines: Flights + Hotels + Transfers + Activities into complete packages
- Each bundle includes:
  - Price breakdown (with taxes)
  - Confidence score (0-100)
  - "Why this bundle" explainability text

**Inputs:** `TravelIntent`  
**Outputs:** Array of `TravelBundle` objects

---

### 3. **Customization Layer**
**Module:** `BundleCustomizer`

- Allows agents to modify bundles in real-time
- Operations: swap flights, swap hotels, add/remove activities, lock items
- Instant recalculation of prices and constraints

**Inputs:** `TravelBundle` + customization changes  
**Outputs:** Modified `TravelBundle` with updated pricing

---

### 4. **Quote Engine Layer**
**Module:** `QuoteEngine`

- Generates client-facing quotes with agent markups
- PDF generation with breakdown, inclusions, exclusions, policies
- Shareable quote links with expiration
- Status tracking (draft → sent → approved → booked)

**Inputs:** `TravelBundle` + `QuoteContext` (agent markup, client info)  
**Outputs:** `TravelQuote` + PDF file

---

### 5. **Booking Engine Layer**
**Module:** `BookingEngine`

- Confirms bookings and manages traveler details
- Live price check against TBO inventory
- Issues documents: PNR, e-tickets, vouchers, certificates
- Creates organized "Trip Folder" with all documents

**Inputs:** Approved `TravelQuote` + `TravelerDetails`  
**Outputs:** `Booking` + `TripFolder`

---

### 6. **Post-Trip Management Layer**
**Module:** `PostTripManager`

- Monitors trips and generates real-time alerts
- Handles disruptions: flight delays, cancellations, schedule changes
- Generates checklists: pre-trip, at-trip, post-trip
- Escalation to human support when needed

**Inputs:** `Booking` + `TripFolder`  
**Outputs:** Updated `TripFolder` with alerts, alternatives, checklists

---

## API Endpoints

### Intent & Bundling
- `POST /api/intents/extract` → Extract intent from query
- `POST /api/bundles/generate` → Generate bundles for intent
- `PUT /api/bundles/:bundleId/customize` → Customize a bundle

### Quoting & Booking
- `POST /api/quotes/generate` → Generate quote from bundle
- `POST /api/quotes/:quoteId/pdf` → Export quote as PDF
- `POST /api/bookings/confirm` → Confirm booking
- `POST /api/bookings/price-check` → Verify prices before booking

### Post-Trip Operations
- `GET /api/trips/:bookingId/folder` → Retrieve trip folder
- `POST /api/trips/:bookingId/monitor` → Monitor trip & generate alerts
- `POST /api/trips/:bookingId/handle-disruption` → Handle disruptions

---

## Data Types & Models

### Core Entities

**TravelIntent**
```typescript
{
  id: string
  destination: string
  startDate: Date
  endDate: Date
  nights: number
  travelers: { adults, children, seniors, infants }
  budget: { currency, total, perPerson }
  preferences: { vibe, activities, accommodation, pace }
  constraints: string[]
  flexibilityFlags: { flexibleDates, flexibleDestination, flexibleBudget }
}
```

**TravelBundle**
```typescript
{
  id: string
  intentId: string
  name: string
  flights: FlightSegment[]
  hotels: HotelSegment[]
  transfers: TransferSegment[]
  activities: ActivitySegment[]
  pricing: { subtotal, taxes, total, breakdown }
  confidence: number (0-100)
  explainability: string
  createdAt: Date
  lastModified: Date
}
```

**TravelQuote**
```typescript
{
  id: string
  quoteNumber: string
  bundle: TravelBundle
  agentMarkup: { percentage, amount }
  finalPrice: number
  inclusions: string[]
  exclusions: string[]
  cancellationPolicy: string
  paymentTerms: string
  status: 'draft' | 'sent' | 'approved' | 'rejected' | 'booked'
  validUntil: Date
  pdfUrl?: string
}
```

**Booking**
```typescript
{
  id: string
  bookingReference: string
  quoteId: string
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed'
  travelers: TravelerDetails[]
  totalPrice: number
  paidAmount: number
  paymentStatus: 'unpaid' | 'partial' | 'completed'
  documents: { pnr, eTickets, hotelVouchers, transferVouchers }
}
```

**TripFolder**
```typescript
{
  bookingId: string
  itinerary: ItineraryEvent[]
  checklists: { pretrip, attrip, posttrip }
  documents: { name, url, type }[]
  alerts: { type, message, severity, resolved }[]
  supportStatus: 'automated' | 'escalated' | 'supported-by-agent'
}
```

---

## Integration Points

### TBO Inventory API
- **Purpose:** Fetch live flights, hotels, transfers, activities
- **Methods:**
  - Search flights by route & date
  - Search hotels by destination & dates
  - Search transfers & activities
  - Live price verification

### External Services (Optional)
- **LLM (OpenAI):** Advanced natural language intent extraction
- **PDF Service:** Quote PDF generation
- **Email:** Send quotes to clients
- **SMS/Push:** Trip alerts and notifications

---

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Logging:** Winston
- **Validation:** Joi

### Frontend (React)
- **Framework:** React 18
- **State Management:** Redux (or Context API)
- **Styling:** Tailwind CSS
- **Forms:** React Hook Form

### Deployment
- **containerization:** Docker
- **Orchestration:** Kubernetes (optional)
- **Database:** MongoDB (structure agnostic)

---

## Key Features

✅ **Intent Extraction** - Parse natural language queries  
✅ **Auto Bundling** - Generate 3-5 complete packages instantly  
✅ **Real-time Customization** - Swap items with instant price recalculation  
✅ **Quote Management** - Multi-format quotes with client approval flow  
✅ **Booking Management** - PNR, tickets, vouchers, all organized  
✅ **Trip Monitoring** - Real-time alerts for delays, disruptions, changes  
✅ **Escalation** - Hybrid automation + human support model  

---

## Scalability & Performance

- **Caching:** Redis for frequently searched routes & hotels
- **Async Processing:** Queue system (Bull/Kafka) for document generation
- **Rate Limiting:** API throttling per agent tier
- **Load Balancing:** Horizontal scaling with multiple server instances

---

## Security & Compliance

- **Authentication:** JWT-based agent authentication
- **Authorization:** Role-based access control (Agent, Admin, Support)
- **Data Privacy:** PII encryption, GDPR compliance
- **Audit Logging:** All transactions logged for compliance

