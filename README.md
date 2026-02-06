# TBO TravelAgent™ - Complete Travel Assistant Platform

> AI-powered B2B travel planning, bundling, quoting & booking assistant for TBO's travel agent ecosystem.

## 🎯 What It Does

**One intent → Complete dynamic package → Client quote & approval → Booking & ticketing → Post-trip management**

- 📍 Extracts travel intent from natural language queries
- 📦 Generates 3-5 complete, bundled travel packages automatically
- ✏️ Allows real-time customization with instant price recalculation
- 📜 Creates professional client quotes with markups and policies
- 🎫 Manages bookings, issues tickets, vouchers, and documents
- 🛡️ Monitors trips with real-time alerts and disruption handling
- 🤝 Hybrid automation + human support escalation model

---

## 🏗️ Architecture Overview

```
Intent Extraction
    ↓
Dynamic Bundling (3-5 options)
    ↓
Real-time Customization
    ↓
Quote Generation + Client Approval
    ↓
Booking & Ticketing
    ↓
Post-Trip Management & Alerts
```

**Key Modules:**
- `IntentExtractor` - Parse queries into structured intent
- `BundleGenerator` - Create complete travel packages
- `BundleCustomizer` - Modify bundles with instant recalculation
- `QuoteEngine` - Generate & manage quotes
- `BookingEngine` - Handle confirmations & documents
- `PostTripManager` - Monitor trips & handle disruptions

---

## 📁 Project Structure

```
tbo-travelagent/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── modules/           # Core business logic
│   │   │   ├── intentExtractor.ts
│   │   │   ├── bundleGenerator.ts
│   │   │   ├── bundleCustomizer.ts
│   │   │   ├── quoteEngine.ts
│   │   │   ├── bookingEngine.ts
│   │   │   └── postTripManager.ts
│   │   ├── routes/            # API endpoints
│   │   ├── middleware/        # Error handling
│   │   ├── utils/             # Logging, helpers
│   │   ├── types/             # TypeScript interfaces
│   │   └── index.ts           # Entry point
│   ├── tests/                 # Unit & integration tests
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/                   # React agent workspace UI
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.tsx
│   └── package.json
│
├── docs/
│   ├── ARCHITECTURE.md        # Detailed technical design
│   └── API.md                 # API documentation (coming soon)
│
├── package.json               # Root package
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- MongoDB (optional, for persistence)

### Installation

```bash
# Clone and navigate
cd tbo-travelagent

# Install all dependencies
npm run install-all

# Configure environment
cd backend
cp .env.example .env
# Edit .env with your TBO API keys

# Start development servers
npm run dev
```

**Backend:** http://localhost:5000  
**Frontend:** http://localhost:3000 (when available)

---

## 📚 API Examples

### 1. Extract Intent from Query

```bash
POST /api/intents/extract
{
  "query": "Goa, 5 nights, 2 adults + 1 child, budget ₹60k, beach, mid-Dec, flexible dates"
}

Response:
{
  "success": true,
  "data": {
    "id": "intent_1234567890",
    "destination": "Goa",
    "startDate": "2024-12-15T00:00:00Z",
    "endDate": "2024-12-20T00:00:00Z",
    "nights": 5,
    "travelers": { "adults": 2, "children": 1, "seniors": 0, "infants": 0 },
    "budget": { "currency": "INR", "total": 60000 },
    "preferences": { "vibe": ["beach"], "accommodation": [] }
  }
}
```

### 2. Generate Bundles

```bash
POST /api/bundles/generate
{
  "intent": { /* TravelIntent object */ }
}

Response:
{
  "success": true,
  "data": [
    {
      "id": "bundle_1",
      "name": "Budget Explorer",
      "pricing": { "total": 45000, "breakdown": {...} },
      "confidence": 75,
      "explainability": "Budget option with good value..."
    },
    {
      "id": "bundle_2",
      "name": "Smart Getaway",
      "pricing": { "total": 65000, ... },
      "confidence": 85
    },
    ...
  ]
}
```

### 3. Customize Bundle

```bash
PUT /api/bundles/bundle_2/customize
{
  "bundle": { /* TravelBundle object */ },
  "changes": {
    "swapHotel": "hotel_new_id",
    "addActivity": ["activity_1", "activity_2"],
    "lockItems": ["flight_1"]
  }
}

Response:
{
  "success": true,
  "data": {
    "bundleId": "bundle_2",
    "changes": { ... },
    "recalculatedBundle": { /* Updated bundle with new pricing */ }
  }
}
```

### 4. Generate Quote

```bash
POST /api/quotes/generate
{
  "bundle": { /* Final TravelBundle */ },
  "context": {
    "agentMarkup": 10,
    "clientName": "John Doe",
    "clientEmail": "john@example.com",
    "validUntil": "2024-02-13T00:00:00Z",
    "includeInsurance": true
  }
}

Response:
{
  "success": true,
  "data": {
    "id": "quote_1234",
    "quoteNumber": "QT1707129600",
    "finalPrice": 71500,
    "agentMarkup": { "percentage": 10, "amount": 6500 },
    "inclusions": [...],
    "cancellationPolicy": "Free cancellation up to 30 days...",
    "status": "draft"
  }
}
```

### 5. Confirm Booking

```bash
POST /api/bookings/confirm
{
  "quote": { /* TravelQuote */ },
  "travelers": [
    {
      "id": "trav_1",
      "title": "Mr",
      "firstName": "John",
      "lastName": "Doe",
      "dateOfBirth": "1985-05-15",
      "nationality": "IN",
      "passportNumber": "A1234567B",
      "email": "john@example.com",
      "phone": "+91-9876543210"
    },
    ...
  ]
}

Response:
{
  "success": true,
  "data": {
    "booking": {
      "id": "booking_1",
      "bookingReference": "BKG1707129600",
      "status": "confirmed",
      "documents": {
        "pnr": "ABC123",
        "eTickets": ["ET001", "ET002"],
        "hotelVouchers": ["HV001"],
        "transferVouchers": ["TV001", "TV002"]
      }
    },
    "tripFolder": { /* Organized documents & itinerary */ }
  }
}
```

---

## 🔄 Workflow Example

**Agent's perspective:**

1. **Query:** "Goa beach escape for 2 adults + child, ₹60k, 5 nights, mid-Dec"
2. **System:** Generates 4 bundle options instantly
3. **Agent customizes:** Swaps one hotel, locks flights, adds 2 activities
4. **Agent generates quote:** 10% markup, sends to client
5. **Client approves:** Quote status → "approved"
6. **Agent confirms:** Enters traveler details, booking created with PNR & tickets
7. **System monitors:** Sends pre-trip checklist, monitors for disruptions
8. **Trip happens:** Real-time alerts (delay, schedule change), auto-alternatives
9. **Post-trip:** Feedback collection, expense management

---

## 🎯 Core Features

| Feature | Details |
|---------|---------|
| **Intent Extraction** | NLP-based parsing of travel queries → structured intent |
| **Auto Bundling** | 3-5 complete packages (flights + hotels + transfers + activities) |
| **Real-time Customization** | Swap items, add/remove activities, lock components, instant pricing |
| **Smart Quoting** | Agent markups, PDF export, shareable links, expiration tracking |
| **Complete Booking** | PNR, e-tickets, vouchers, hotel certificates, all organized |
| **Trip Monitoring** | Alerts for delays, cancellations, schedule changes, reminders |
| **Disruption Handling** | Auto alternatives for flights/hotels, escalation to support |
| **Post-Trip Checklists** | Pre-trip, at-trip, post-trip organized checklists |
| **Traveler Portal** | View itinerary, documents, alerts (via TBO's Roamer app) |
| **Agent Analytics** | Conversion rates, bundle performance, customer satisfaction |

---

## 🔐 Security & Compliance

- ✅ JWT authentication for agents
- ✅ Role-based access control (Agent, Admin, Support)
- ✅ PII encryption for traveler details
- ✅ Audit logging for all transactions
- ✅ GDPR & data privacy compliance ready

---

## 📊 Tech Stack

**Backend:**
- Node.js + TypeScript
- Express.js + Joi validation
- Winston logging
- MongoDB (when needed)

**Frontend:**
- React 18 + TypeScript
- Tailwind CSS
- Redux (state management)

**Deployment:**
- Docker containerization
- Kubernetes-ready (optional)

---

## 🚧 Roadmap

- [ ] Frontend React UI (Agent Workspace)
- [ ] Advanced NLP with OpenAI integration
- [ ] Real TBO API integration
- [ ] Payment processing (Razorpay, Stripe)
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Mobile app for travelers
- [ ] AI-powered price optimization
- [ ] Group booking engine

---

## 📖 Documentation

- [Architecture & Design](docs/ARCHITECTURE.md) - Technical deep dive
- API Documentation - (coming soon)
- Agent Workflow Guide - (coming soon)
- Integration Guide - (coming soon)

---

## 🤝 Contributing

Pull requests welcome. For major changes, please open an issue first.

---

## 📞 Support

**TBO Tech Team**
- Email: tech@tbo.com
- Slack: #travelagent-dev

---

## 📄 License

MIT License - See LICENSE file for details

---

**Built with ❤️ for travel agents by TBO**
