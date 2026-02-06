# TBO TravelAgent™ - Development & Deployment Guide

## 🚀 Local Development Setup

### Prerequisites
- **Node.js** 16+ and npm
- **MongoDB** (optional, for data persistence)
- **Git**

### Step 1: Clone & Install Dependencies

```bash
# Navigate to project
cd tbo-travelagent

# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Go back to root
cd ..
```

### Step 2: Configure Environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```
NODE_ENV=development
PORT=5000
LOG_LEVEL=info
TBO_API_BASE_URL=https://api.tbo.com/v1
TBO_API_KEY=your_api_key
TBO_API_SECRET=your_api_secret
CORS_ORIGIN=http://localhost:3000
```

### Step 3: Start Development Servers

**Option A: Run both simultaneously (recommended)**
```bash
npm run dev
```

**Option B: Run separately**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **API Health Check:** http://localhost:5000/health

---

## 📝 Building for Production

### Build Backend

```bash
cd backend
npm run build
npm start
```

### Build Frontend

```bash
cd frontend
npm run build
npm run preview
```

---

## 🐳 Docker Deployment

### Build Docker Image

```bash
# Build backend image
cd backend
docker build -t tbo-travelagent-backend:1.0.0 .

# Build frontend image  
cd ../frontend
docker build -t tbo-travelagent-frontend:1.0.0 .
```

### Run with Docker Compose

Create `docker-compose.yml` at project root:

```yaml
version: '3.8'

services:
  backend:
    image: tbo-travelagent-backend:1.0.0
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - PORT=5000
      - CORS_ORIGIN=http://localhost:3000
    depends_on:
      - mongodb

  frontend:
    image: tbo-travelagent-frontend:1.0.0
    ports:
      - "3000:3000"
    depends_on:
      - backend

  mongodb:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

Run:
```bash
docker-compose up -d
```

---

## 🧪 Testing

### Backend Unit Tests

```bash
cd backend
npm test
```

### Backend Integration Tests

```bash
cd backend
npm run test:integration
```

### Frontend Tests

```bash
cd frontend
npm test
```

---

## 📊 Project Structure & Key Files

### Backend Structure
```
backend/
├── src/
│   ├── modules/           # Core business logic
│   │   ├── intentExtractor.ts
│   │   ├── bundleGenerator.ts
│   │   ├── bundleCustomizer.ts
│   │   ├── quoteEngine.ts
│   │   ├── bookingEngine.ts
│   │   └── postTripManager.ts
│   ├── routes/            # API endpoints
│   ├── middleware/        # Express middleware
│   ├── utils/             # Utilities (logging)
│   ├── types/             # TypeScript interfaces
│   └── index.ts           # Application entry
├── tests/                 # Test files
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
└── .env.example           # Environment template
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── IntentForm.tsx         # Step 1: Query input
│   │   ├── BundleDisplay.tsx      # Step 2: Bundle selection
│   │   ├── BundleCustomizer.tsx   # Step 3: Customization
│   │   └── QuoteBuilder.tsx       # Step 4: Quote generation
│   ├── App.tsx                    # Main app & state management
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
├── index.html             # HTML template
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
└── package.json           # Dependencies
```

---

## 🔌 API Endpoints Reference

### Intent Extraction
```
POST /api/intents/extract
Body: { "query": "Goa, 5 nights, ..." }
Response: { "data": { id, destination, dates, ... } }
```

### Bundle Generation
```
POST /api/bundles/generate
Body: { "intent": { /* Intent object */ } }
Response: { "data": [ /* Array of bundles */ ] }
```

### Bundle Customization
```
PUT /api/bundles/:bundleId/customize
Body: { "bundle": {...}, "changes": {...} }
Response: { "data": { bundleId, changes, recalculatedBundle } }
```

### Quote Generation
```
POST /api/quotes/generate
Body: { "bundle": {...}, "context": {...} }
Response: { "data": { id, quoteNumber, finalPrice, ... } }
```

### Booking Confirmation
```
POST /api/bookings/confirm
Body: { "quote": {...}, "travelers": [...] }
Response: { "data": { booking, tripFolder } }
```

### Trip Monitoring
```
POST /api/trips/:bookingId/monitor
Body: { "booking": {...}, "tripFolder": {...} }
Response: { "data": { /* Updated tripFolder with alerts */ } }
```

---

## 🔒 Security Checklist

- [ ] Set strong JWT secret in `.env`
- [ ] Enable HTTPS in production
- [ ] Enable rate limiting on API
- [ ] Validate and sanitize all inputs
- [ ] Encrypt sensitive data (PII, payment details)
- [ ] Setup CORS correctly
- [ ] Use environment variables for all secrets
- [ ] Enable logging and monitoring
- [ ] Regular security audits
- [ ] Keep dependencies updated

---

## 📈 Performance Optimization

### Backend
1. **Caching:** Add Redis for frequent queries
   ```bash
   npm install redis
   ```

2. **Database Indexing:** Index frequently searched fields
   ```javascript
   db.travels.createIndex({ destination: 1, startDate: 1 })
   ```

3. **Async Processing:** Use job queues for heavy tasks
   ```bash
   npm install bull
   ```

4. **API Rate Limiting:** Prevent abuse
   ```bash
   npm install express-rate-limit
   ```

### Frontend
1. **Code Splitting:** Lazy load components
   ```javascript
   const BundleDisplay = React.lazy(() => import('./BundleDisplay'))
   ```

2. **Image Optimization:** Use next-gen formats
3. **Bundle Analyzing:** Check bundle size
   ```bash
   npm install --save-dev webpack-bundle-analyzer
   ```

---

## 🚨 Troubleshooting

### Backend Won't Start
```bash
# Check if port 5000 is in use
lsof -i :5000

# Kill process on that port
kill -9 <PID>
```

### Frontend Connection Issues
- Ensure backend is running on port 5000
- Check CORS configuration in `.env`
- Clear browser cache and cookies

### MongoDB Connection Failed
```bash
# Start MongoDB locally
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

### Dependencies Conflict
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Additional Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [MongoDB Guide](https://docs.mongodb.com/)
- [TBO API Documentation](https://docs.tbo.com) (when integrated)

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/feature-name`
2. Make changes and commit: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/feature-name`
4. Submit a pull request

---

## 📞 Support & Contact

**Issues or Questions?**
- Email: tech@tbo.com
- Slack: #travelagent-dev
- GitHub Issues: [project-repo]/issues

