# TBO TravelAgent™ - API Documentation

## Base URL

**Development:** `http://localhost:5000`  
**Production:** `https://api.travelagent.tbo.com`

---

## Authentication

All endpoints (except `/health`) require JWT token in header:

```
Authorization: Bearer <jwt-token>
X-Agent-ID: <agent-id>
```

---

## 1. Intent Extraction

### Extract Intent from Natural Language Query

**Endpoint:** `POST /api/intents/extract`

**Request:**
```json
{
  "query": "Goa beach vacation, 5 nights, 2 adults + 1 child, ₹60k budget, mid-December, flexible dates"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "intent_1707129600123",
    "destination": "Goa",
    "startDate": "2024-12-15T00:00:00Z",
    "endDate": "2024-12-20T00:00:00Z",
    "nights": 5,
    "travelers": {
      "adults": 2,
      "children": 1,
      "seniors": 0,
      "infants": 0
    },
    "budget": {
      "currency": "INR",
      "total": 60000,
      "perPerson": 20000
    },
    "preferences": {
      "vibe": ["beach"],
      "activities": [],
      "accommodation": [],
      "pace": "relaxed"
    },
    "constraints": [],
    "flexibilityFlags": {
      "flexibleDates": true,
      "flexibleDestination": false,
      "flexibleBudget": false
    }
  },
  "timestamp": "2024-02-06T10:30:00Z"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Invalid query format",
  "timestamp": "2024-02-06T10:30:00Z"
}
```

---

## 2. Bundle Generation

### Generate Travel Packages from Intent

**Endpoint:** `POST /api/bundles/generate`

**Request:**
```json
{
  "intent": {
    "id": "intent_1707129600123",
    "destination": "Goa",
    "startDate": "2024-12-15T00:00:00Z",
    "endDate": "2024-12-20T00:00:00Z",
    "nights": 5,
    "travelers": {"adults": 2, "children": 1, "seniors": 0, "infants": 0},
    "budget": {"currency": "INR", "total": 60000},
    "preferences": {"vibe": ["beach"], "pace": "relaxed"},
    "constraints": []
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "bundle_1707129600456",
      "intentId": "intent_1707129600123",
      "name": "Budget Explorer",
      "description": "Budget option with all essentials",
      "flights": [
        {
          "id": "flight_123",
          "from": "DEL",
          "to": "GOA",
          "departure": "2024-12-15T08:00:00Z",
          "arrival": "2024-12-15T12:00:00Z",
          "airline": "Air India",
          "flightNumber": "AI234",
          "duration": 240,
          "stops": 0,
          "cabin": "economy",
          "price": 4000,
          "tax": 720
        },
        {
          "id": "flight_124",
          "from": "GOA",
          "to": "DEL",
          "departure": "2024-12-20T14:00:00Z",
          "arrival": "2024-12-20T18:00:00Z",
          "airline": "Air India",
          "flightNumber": "AI235",
          "duration": 240,
          "stops": 0,
          "cabin": "economy",
          "price": 4000,
          "tax": 720
        }
      ],
      "hotels": [
        {
          "id": "hotel_456",
          "name": "Sunset Resort",
          "destination": "Goa",
          "checkIn": "2024-12-15T00:00:00Z",
          "checkOut": "2024-12-20T00:00:00Z",
          "nights": 5,
          "category": "budget",
          "rooms": [
            {
              "room": "2 adults + 1 child",
              "adults": 2,
              "children": 1
            }
          ],
          "price": 15000,
          "tax": 2700,
          "amenities": ["WiFi", "AC", "Parking"],
          "rating": 4.2
        }
      ],
      "transfers": [
        {
          "id": "transfer_789",
          "from": "Goa Airport",
          "to": "Hotel",
          "type": "airport-hotel",
          "vehicle": "Standard AC Cab",
          "date": "2024-12-15T12:30:00Z",
          "time": "12:30",
          "price": 500,
          "capacity": 5
        },
        {
          "id": "transfer_790",
          "from": "Hotel",
          "to": "Goa Airport",
          "type": "hotel-airport",
          "vehicle": "Standard AC Cab",
          "date": "2024-12-20T13:00:00Z",
          "time": "13:00",
          "price": 500,
          "capacity": 5
        }
      ],
      "activities": [
        {
          "id": "activity_101",
          "name": "Beach Sunset Tour",
          "destination": "Goa",
          "category": "beach",
          "date": "2024-12-16T17:00:00Z",
          "duration": 3,
          "price": 1000,
          "includes": ["Guide", "Transport"],
          "maxParticipants": 20
        }
      ],
      "pricing": {
        "subtotal": 24420,
        "taxes": 1221,
        "total": 25641,
        "breakdown": {
          "flights": 9440,
          "hotels": 17700,
          "transfers": 1000,
          "activities": 1000
        }
      },
      "confidence": 75,
      "explainability": "Budget option ideal for family vacations with comfortable stays and curated activities.",
      "createdAt": "2024-02-06T10:30:00Z",
      "lastModified": "2024-02-06T10:30:00Z"
    },
    {
      "id": "bundle_1707129600457",
      "name": "Smart Getaway",
      "confidence": 85,
      "pricing": {"total": 65000}
    }
  ],
  "timestamp": "2024-02-06T10:30:00Z"
}
```

---

## 3. Bundle Customization

### Customize a Bundle with Changes

**Endpoint:** `PUT /api/bundles/:bundleId/customize`

**Request:**
```json
{
  "bundle": {
    "id": "bundle_1707129600456",
   ...
  },
  "changes": {
    "swapFlight": "flight_alt_123",
    "swapHotel": "hotel_alt_456",
    "addActivity": ["activity_201", "activity_202"],
    "removeActivity": ["activity_101"],
    "lockItems": ["flight_123", "flight_124"]
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "bundleId": "bundle_1707129600456",
    "changes": {
      "removeActivity": ["activity_101"],
      "addActivity": ["activity_201", "activity_202"]
    },
    "recalculatedBundle": {
      "id": "bundle_1707129600456",
      "pricing": {
        "subtotal": 28420,
        "taxes": 1421,
        "total": 29841,
        "breakdown": {
          "flights": 9440,
          "hotels": 17700,
          "transfers": 1000,
          "activities": 2000
        }
      },
      "activities": [
        {
          "id": "activity_201",
          "name": "Water Sports",
          "price": 1500
        },
        {
          "id": "activity_202",
          "name": "Local Sightseeing",
          "price": 1500
        }
      ]
    }
  },
  "timestamp": "2024-02-06T10:35:00Z"
}
```

---

## 4. Quote Generation

### Generate Client-Facing Quote

**Endpoint:** `POST /api/quotes/generate`

**Request:**
```json
{
  "bundle": {
    "id": "bundle_1707129600456",
    ...
  },
  "context": {
    "agentMarkup": 10,
    "clientName": "John Doe",
    "clientEmail": "john@example.com",
    "validUntil": "2024-02-13T00:00:00Z",
    "includeInsurance": true
  }
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "quote_1707129600789",
    "quoteNumber": "QT1707129600",
    "context": {
      "bundleId": "bundle_1707129600456",
      "agentMarkup": 10,
      "clientName": "John Doe",
      "clientEmail": "john@example.com",
      "validUntil": "2024-02-13T00:00:00Z",
      "includeInsurance": true
    },
    "bundle": { ...bundle },
    "agentMarkup": {
      "percentage": 10,
      "amount": 2984
    },
    "finalPrice": 32825,
    "inclusions": [
      "Round-trip flights with taxes",
      "5 nights accommodation",
      "Airport transfers",
      "2 sightseeing activities",
      "24/7 customer support",
      "Travel itinerary and documents"
    ],
    "exclusions": [
      "Travel insurance (optional add-on)",
      "Personal expenses and meals",
      "Visa fees",
      "Domestic transfers"
    ],
    "cancellationPolicy": "Free cancellation up to 30 days before departure. 50% refund 15-30 days before. No refund within 15 days.",
    "paymentTerms": "50% advance, balance 10 days before departure",
    "status": "draft",
    "createdAt": "2024-02-06T10:40:00Z",
    "validUntil": "2024-02-13T00:00:00Z",
    "pdfUrl": "/documents/quote_QT1707129600.pdf"
  },
  "timestamp": "2024-02-06T10:40:00Z"
}
```

---

## 5. Booking Confirmation

### Confirm Booking with Traveler Details

**Endpoint:** `POST /api/bookings/confirm`

**Request:**
```json
{
  "quote": {
    "id": "quote_1707129600789",
    ...
  },
  "travelers": [
    {
      "id": "trav_1",
      "title": "Mr",
      "firstName": "John",
      "lastName": "Doe",
      "dateOfBirth": "1985-05-15",
      "nationality": "IN",
      "passportNumber": "A1234567B",
      "passportExpiry": "2026-05-15",
      "email": "john@example.com",
      "phone": "+91-9876543210",
      "type": "adult"
    },
    {
      "id": "trav_2",
      "title": "Mrs",
      "firstName": "Jane",
      "lastName": "Doe",
      "dateOfBirth": "1987-03-20",
      "nationality": "IN",
      "passportNumber": "B9876543A",
      "passportExpiry": "2025-03-20",
      "email": "jane@example.com",
      "phone": "+91-9876543211",
      "type": "adult"
    },
    {
      "id": "trav_3",
      "title": "Master",
      "firstName": "Jack",
      "lastName": "Doe",
      "dateOfBirth": "2015-07-10",
      "nationality": "IN",
      "passportNumber": "C5432109Z",
      "passportExpiry": "2027-07-10",
      "email": "jack@example.com",
      "phone": "+91-9876543212",
      "type": "child"
    }
  ]
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "booking": {
      "id": "booking_1707129600999",
      "bookingReference": "BKG1707129600",
      "quoteId": "quote_1707129600789",
      "bundleId": "bundle_1707129600456",
      "status": "confirmed",
      "travelers": [...],
      "totalPrice": 32825,
      "paidAmount": 16412.5,
      "remainingAmount": 16412.5,
      "paymentStatus": "partial",
      "bookingDate": "2024-02-06T10:45:00Z",
      "departureDate": "2024-12-15T08:00:00Z",
      "returnDate": "2024-12-20T18:00:00Z",
      "documents": {
        "pnr": "ABC123XYZ",
        "eTickets": [
          "ET001A1234567B",
          "ET002A1234567B",
          "ET001B9876543A",
          "ET002B9876543A",
          "ET001C5432109Z",
          "ET002C5432109Z"
        ],
        "hotelVouchers": ["HTL001GOA001"],
        "transferVouchers": ["TRF001AH", "TRF002HA"],
        "insuranceCertificate": "INS001GRP"
      }
    },
    "tripFolder": {
      "bookingId": "booking_1707129600999",
      "bookingReference": "BKG1707129600",
      "documents": [
        {
          "name": "PNR",
          "url": "/documents/ABC123XYZ.pdf",
          "type": "pnr"
        },
        {
          "name": "E-Ticket (Adult 1)",
          "url": "/documents/ET001A1234567B.pdf",
          "type": "eticket"
        },
        {
          "name": "Hotel Voucher",
          "url": "/documents/HTL001GOA001.pdf",
          "type": "voucher"
        },
        {
          "name": "Transfer Voucher (A→H)",
          "url": "/documents/TRF001AH.pdf",
          "type": "voucher"
        }
      ],
      "itinerary": [
        {
          "id": "evt_1",
          "type": "flight",
          "time": "2024-12-15T08:00:00Z",
          "title": "Departure Flight",
          "details": "Air India AI234",
          "location": "Delhi Airport",
          "confirmationNumber": "ABC123XYZ"
        },
        {
          "id": "evt_2",
          "type": "hotel-checkin",
          "time": "2024-12-15T14:00:00Z",
          "title": "Hotel Check-in",
          "details": "Sunset Resort, Goa",
          "location": "Goa"
        },
        {
          "id": "evt_3",
          "type": "activity",
          "time": "2024-12-16T17:00:00Z",
          "title": "Beach Sunset Tour",
          "details": "3-hour guided tour"
        },
        {
          "id": "evt_4",
          "type": "hotel-checkout",
          "time": "2024-12-20T11:00:00Z",
          "title": "Hotel Check-out"
        },
        {
          "id": "evt_5",
          "type": "flight",
          "time": "2024-12-20T14:00:00Z",
          "title": "Return Flight",
          "details": "Air India AI235",
          "confirmationNumber": "ABC123XYZ"
        }
      ],
      "checklists": {
        "pretrip": [
          "Check passport validity",
          "Download travel insurance",
          "Inform bank of travel dates",
          "Pack luggage",
          "Confirm flight timings"
        ],
        "attrip": [
          "Check room condition",
          "Verify hotel charges",
          "Attend scheduled activities",
          "Keep receipts"
        ],
        "posttrip": [
          "Request hotel invoice",
          "Submit feedback",
          "Check credit card charges"
        ]
      },
      "alerts": [],
      "supportStatus": "automated"
    }
  },
  "timestamp": "2024-02-06T10:45:00Z"
}
```

---

## 6. Trip Monitoring

### Monitor Trip & Generate Alerts

**Endpoint:** `POST /api/trips/:bookingId/monitor`

**Request:**
```json
{
  "booking": { ...booking },
  "tripFolder": { ...tripFolder }
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "bookingId": "booking_1707129600999",
    "alerts": [
      {
        "id": "alert_001",
        "type": "flight-delay",
        "message": "You might face a 30-minute delay on your departure flight. We're monitoring the situation.",
        "severity": "warning",
        "createdAt": "2024-02-06T10:50:00Z",
        "resolved": false
      },
      {
        "id": "alert_002",
        "type": "reminder",
        "message": "Your trip starts in 7 days. Complete your checklist and prepare for departure.",
        "severity": "info",
        "createdAt": "2024-02-06T10:50:00Z",
        "resolved": false
      }
    ],
    "supportStatus": "automated"
  },
  "timestamp": "2024-02-06T10:50:00Z"
}
```

---

## Error Codes & Messages

| Code | Message | Action |
|------|---------|--------|
| 400 | Invalid query format | Check query syntax |
| 401 | Unauthorized | Provide JWT token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Resource not found | Check ID existence |
| 429 | Rate limit exceeded | Wait before retrying |
| 500 | Internal server error | Contact support |

---

## Rate Limiting

- **Free Tier:** 100 requests/hour
- **Pro Tier:** 1000 requests/hour
- **Enterprise:** Unlimited

Headers in response:
```
X-Rate-Limit-Limit: 100
X-Rate-Limit-Remaining: 95
X-Rate-Limit-Reset: 1707132000
```

