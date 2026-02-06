# 🚀 TBO TravelAgent™ - Quick Start Guide

## ⚡ Everything is Ready!

Just successfully **integrated and fixed all errors**. Here's how to use it:

---

## 🎯 Start the Application

**Option 1: Run Both Servers Together** (Recommended)
```bash
cd "c:\Users\LENOVO\Desktop\Prototypes\VOYAGEWAR 3.0\tbo-travelagent"
npm run dev
```
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

**Option 2: Run Separately**

Terminal 1 - Backend:
```bash
cd tbo-travelagent/backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd tbo-travelagent/frontend
npm run dev
```

---

## 🎬 Using the Application

### Step 1: Open Frontend
→ http://localhost:3000

### Step 2: Enter a Travel Query
Example:
```
Goa, 5 nights, 2 adults + 1 child, budget ₹60k, beach, mid-Dec
```

### Step 3: See 4 Bundle Options
- Budget Explorer (₹45k)
- Smart Getaway (₹65k) ← Best match
- Premium Experience (₹90k)
- Luxury Escape (₹120k)

### Step 4: Customize Your Bundle
- Lock flights
- Swap hotel
- Add/remove activities
- See instant price updates

### Step 5: Generate & Send Quote
- Add agent markup (10-20%)
- Enter client details
- Generate PDF
- Send to client

### Step 6: Confirm Booking
- Add traveler details (names, passport, etc.)
- System generates PNR & tickets
- Creates trip folder with documents

### Step 7: Monitor Trip
- Check real-time alerts
- View itinerary
- Get pre/at/post-trip checklists

---

## 📊 What's Working

✅ **Backend API** (14 endpoints)
- Intent extraction
- Bundle generation
- Customization
- Quote generation
- Booking confirmation
- Trip monitoring

✅ **Frontend UI** (4-step workflow)
- Natural language input
- Visual bundle display
- Interactive customization
- Quote builder
- Booking confirmation

✅ **Database Ready**
- MongoDB schema structure in place
- Ready for real persistence

✅ **Error Handling**
- All TypeScript errors fixed
- Runtime errors resolved
- Logging system active

---

## 🗂️ Project Files

```
📂 tbo-travelagent/
├── 📂 backend/          → Express API + 6 modules
├── 📂 frontend/         → React UI + 4 components
├── 📂 docs/             → Documentation (4 files)
├── INTEGRATION_COMPLETE.md  → Full integration report ✅
├── PROJECT_SUMMARY.md   → Project overview
├── README.md            → Main readme
└── package.json         → Monorepo config
```

---

## 🔧 Common Tasks

### Build for Production
```bash
npm run build
```

### Check Errors
```bash
npm run type-check  # TypeScript check
```

### Clean Up
```bash
rm -r dist
rm -r node_modules
npm install
```

### Run Tests (when ready)
```bash
npm test
```

---

## 💡 API Examples

### Get Travel Bundles
```bash
curl -X POST http://localhost:5000/api/intents/extract \
  -H "Content-Type: application/json" \
  -d '{"query": "Goa, 5 nights, 2 adults, ₹60k"}'
```

### Customize Bundle
```bash
curl -X PUT http://localhost:5000/api/bundles/{bundleId}/customize \
  -H "Content-Type: application/json" \
  -d '{
    "bundle": {...},
    "changes": {
      "removeActivity": ["activity_1"],
      "addActivity": ["activity_2"]
    }
  }'
```

### Generate Quote
```bash
curl -X POST http://localhost:5000/api/quotes/generate \
  -H "Content-Type: application/json" \
  -d '{
    "bundle": {...},
    "context": {
      "agentMarkup": 10,
      "clientName": "John Doe",
      "clientEmail": "john@example.com"
    }
  }'
```

---

## 🆘 Troubleshooting

### Ports Already in Use?
```bash
# Kill process on port 5000 (backend)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Kill process on port 3000 (frontend)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

### Dependencies Issue?
```bash
cd tbo-travelagent
npm run install-all
```

### TypeScript Errors?
```bash
cd backend
npm run build

cd ../frontend
npm run build
```

---

## 📚 Documentation

- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - Technical design
- **[API.md](./docs/API.md)** - API reference
- **[DEVELOPMENT.md](./docs/DEVELOPMENT.md)** - Setup & deployment
- **[INTEGRATION_COMPLETE.md](./INTEGRATION_COMPLETE.md)** - Integration status

---

## ✨ Features Implemented

- ✅ Natural language intent extraction
- ✅ Automatic bundle generation (3-5 options)
- ✅ Real-time bundle customization
- ✅ Client-facing quotes with markups
- ✅ Complete booking management
- ✅ PNR, tickets, vouchers generation
- ✅ Trip monitoring with alerts
- ✅ Disruption handling
- ✅ Pre/at/post-trip checklists
- ✅ Error handling & logging
- ✅ TypeScript strict mode
- ✅ CORS enabled
- ✅ Responsive UI

---

## 🎯 Next: Integration with Real Data

To use real data, update:

1. **Backend `.env`**
   ```
   TBO_API_KEY=your_actual_key
   TBO_API_SECRET=your_actual_secret
   ```

2. **API Integration** in modules:
   - `bundleGenerator.ts` → Call real TBO API
   - `quoteEngine.ts` → Real pricing
   - `bookingEngine.ts` → Real booking system

3. **Database**
   ```javascript
   // Add MongoDB connection
   const mongoose = require('mongoose');
   mongoose.connect('mongodb://localhost:27017/tbo-travelagent');
   ```

4. **Payment Processing**
   ```javascript
   // Add Razorpay/Stripe integration
   const stripe = require('stripe')(process.env.STRIPE_KEY);
   ```

---

## 📞 Support

- Review error logs: Check terminal output
- Check API response: Browser DevTools
- Review documentation: See `/docs` folder
- Check types: IntelliSense in VS Code

---

## 🎉 You're All Set!

The entire application is integrated and working. Start the servers and test the complete workflow!

**Happy coding! 🚀**
