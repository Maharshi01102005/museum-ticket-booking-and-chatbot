# System Architecture & Technical Documentation

## 🏗️ System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend Layer                            │
├─────────────────────────────────────────────────────────────┤
│  • Customer Dashboard (customer-dashboard.html)              │
│  • Manager Dashboard (manager-dashboard.html)                │
│  • Authentication (login.html, register.html)                │
│  • Support Pages (faq.html, customer-support.html)           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP/REST API
                       ↓
┌─────────────────────────────────────────────────────────────┐
│                    Backend Layer (Node.js/Express)           │
├─────────────────────────────────────────────────────────────┤
│  • API Routes (/api/bookings, /api/payments, etc.)           │
│  • Business Logic (Booking, Payment processing)              │
│  • Error Handling & Validation                               │
│  • CORS & Security Middleware                                │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ SQL Queries
                       ↓
┌─────────────────────────────────────────────────────────────┐
│                  Data Layer (SQLite)                         │
├─────────────────────────────────────────────────────────────┤
│  • bookings (Ticket reservation records)                     │
│  • payments (Payment transaction records)                    │
│  • customers (User information)                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Database Schema

### Table: bookings
```sql
CREATE TABLE bookings (
    id TEXT PRIMARY KEY,              -- Unique booking ID
    customerId TEXT,                  -- Customer reference
    customerName TEXT,                -- Booking holder name
    customerEmail TEXT,               -- Contact email
    phoneNumber TEXT,                 -- Contact phone
    ticketName TEXT,                  -- Ticket type name
    ticketType TEXT,                  -- adult/child/senior/family
    visitDate TEXT,                   -- YYYY-MM-DD format
    visitTime TEXT,                   -- HH:MM format
    ticketCount INTEGER,              -- Number of tickets
    totalPrice REAL,                  -- USD amount
    totalPriceINR REAL,               -- INR amount
    status TEXT,                      -- pending/confirmed/cancelled
    bookingDate TEXT,                 -- ISO timestamp
    createdAt DATETIME,               -- Server creation time
    updatedAt DATETIME                -- Last update time
);

-- Indexes for performance
CREATE INDEX idx_bookings_email ON bookings(customerEmail);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_date ON bookings(visitDate);
```

### Table: payments
```sql
CREATE TABLE payments (
    id TEXT PRIMARY KEY,              -- Unique payment ID
    bookingId TEXT,                   -- Foreign key to booking
    paymentMethod TEXT,               -- upi/card/cash
    amount REAL,                      -- USD amount
    amountINR REAL,                   -- INR amount
    status TEXT,                      -- completed/failed/pending
    transactionId TEXT,               -- Payment gateway ID
    cardLastFour TEXT,                -- Last 4 digits (if card)
    upiId TEXT,                       -- UPI ID (if UPI)
    paymentDate TEXT,                 -- Transaction time
    createdAt DATETIME,               -- Record creation time
    FOREIGN KEY (bookingId) REFERENCES bookings(id)
);

-- Indexes for performance
CREATE INDEX idx_payments_booking ON payments(bookingId);
CREATE INDEX idx_payments_method ON payments(paymentMethod);
```

### Table: customers
```sql
CREATE TABLE customers (
    id TEXT PRIMARY KEY,              -- Customer ID
    name TEXT,                        -- Full name
    email TEXT UNIQUE,                -- Unique email
    phoneNumber TEXT,                 -- Contact
    role TEXT,                        -- customer/manager/employee
    createdAt DATETIME,               -- Account creation
    updatedAt DATETIME                -- Last update
);
```

---

## 🔄 Data Flow

### Booking Flow
```
1. Customer fills booking form
   ↓
2. Frontend validates input
   ↓
3. Show payment options (UPI/Card/Cash)
   ↓
4. Customer selects payment method
   ↓
5. POST /api/bookings with booking & payment data
   ↓
6. Backend inserts to database
   ↓
7. Return bookingId & paymentId
   ↓
8. Save to localStorage (backup)
   ↓
9. Display confirmation to customer
   ↓
10. Manager sees in dashboard in real-time
```

### Payment Processing
```
UPI Payment:
  1. Customer scans QR code with UPI app
  2. QR contains: upi://pay?pa=upiid&pn=name&am=amount&cu=INR
  3. Customer confirms in UPI app
  4. Payment sent to merchant account
  5. Frontend records payment completion
  6. Backend updates booking status to 'confirmed'

Card Payment:
  1. Customer enters card details
  2. Frontend validates format
  3. Backend would process with payment gateway
  4. Update booking status
  5. Record transaction ID

Cash Payment:
  1. Note created in system
  2. Status: pending-cash
  3. Actual payment at museum counter
  4. Manager updates status: confirmed-cash
```

---

## 🔐 Security Implementation

### Frontend Security
- Input validation (type checking, length limits)
- XSS prevention (escaping user input)
- CSRF token (can be added)
- Secure password storage (hashed, salted)
- localStorage with sensitive data (encrypted recommended)

### Backend Security
```javascript
// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5000',
    credentials: true
}));

// Rate limiting (recommended)
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});

// Body size limits
app.use(bodyParser.json({ limit: '10kb' }));
```

### Data Security
- Passwords: Should be hashed with bcrypt
- Payment data: Should be encrypted
- API keys: Use environment variables
- Database: Local backups, encrypted if possible

---

## 📈 Performance Optimization

### Frontend
- Lazy loading of dashboard components
- Debounced search/filter
- Local caching with localStorage
- Efficient DOM updates
- Minification of CSS/JS (production)

### Backend
- Database indexes on frequently queried fields
- Connection pooling (recommended for production)
- Caching layer (Redis recommended)
- Async/await for non-blocking operations
- Query optimization

### Database
- Indexes on: email, status, visitDate
- Partitioning by year (future)
- Query result pagination
- Archive old records

---

## 🔄 API Contracts

### Request Format
```javascript
{
    "contentType": "application/json",
    "headers": {
        "Authorization": "Bearer token" // For future use
    }
}
```

### Response Format
```javascript
{
    "success": true/false,
    "message": "Human readable message",
    "data": {} // or [],
    "error": "Error message if failed",
    "timestamp": "ISO 8601"
}
```

### Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 404: Not Found
- 500: Server Error

---

## 🧪 Testing Strategy

### Unit Testing
```bash
npm install --save-dev jest
npm test
```

### Integration Testing
```javascript
// Test API endpoints
POST /api/bookings → verify database insert
GET /api/bookings/:id → verify retrieval
PUT /api/bookings/:id/status → verify update
```

### Load Testing
```bash
npm install -g clinic
clinic doctor -- node server.js
```

---

## 📊 Monitoring & Logging

### Logs to Track
```
[TIMESTAMP] [LEVEL] [SERVICE] MESSAGE
[2026-04-16 10:30:45] [INFO] [BOOKING] New booking created - ID: BK123456
[2026-04-16 10:31:12] [ERROR] [PAYMENT] Card validation failed
[2026-04-16 10:31:15] [WARNING] [DATABASE] Slow query detected
```

### Metrics to Monitor
- API response time (target: <200ms)
- Database query time (target: <100ms)
- Error rate (target: <0.1%)
- Bookings per hour
- Revenue per day
- Server CPU/Memory usage

---

## 🚀 Scaling Strategy

### Phase 1 (Current)
- Single server
- SQLite database
- Suitable for: <1000 bookings/month

### Phase 2
- Load balancer
- PostgreSQL database
- Redis cache
- Suitable for: 10K+ bookings/month

### Phase 3
- Microservices architecture
- Database sharding
- Message Queue (RabbitMQ/Kafka)
- CDN for static files
- Suitable for: 100K+ bookings/month

### Phase 4
- Kubernetes orchestration
- DynamoDB/MongoDB
- ElastiCache
- AWS S3 for files
- Suitable for: 1M+ bookings/month

---

## 📋 API Versioning

### Current
`/api/v1/` (implicit in current version)

### Future Support
```
/api/v1/bookings   (legacy)
/api/v2/bookings   (new features)
```

---

## 🔄 CI/CD Pipeline

```
Code Push → GitHub
    ↓
GitHub Actions → Run Tests
    ↓
Tests Pass → Build Docker Image
    ↓
Push to Registry → Deploy to Production
    ↓
Health Checks → Monitor
```

---

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | Node.js | 16+ |
| **Framework** | Express.js | 4.18+ |
| **Database** | SQLite3 | 5.1+ |
| **Frontend** | HTML5/CSS3/JS | ES6+ |
| **Container** | Docker | 20+ |
| **Cloud** | Heroku/AWS/Azure | - |

---

## 📞 Support Contacts

**Backend Issues**: Check server logs, verify API endpoints
**Database Issues**: Reset bookings.db, check schema
**Frontend Issues**: Check browser console (F12)
**Payment Issues**: Verify UPI ID, test with sandbox

---

## 🔗 Related Documentation

- README.md - Installation & features
- QUICKSTART.md - Get started in 5 minutes
- DEPLOYMENT.md - Deploy to production
- API Reference - Detailed endpoint documentation

---

**Last Updated**: April 16, 2026
**Version**: 1.0.0
**Status**: Production Ready
