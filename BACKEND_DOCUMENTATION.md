# 🏛️ Museum Booking System - Backend Documentation

## Quick Start

```bash
# Install dependencies
npm install

# Start server
npm start

# Server will run on http://localhost:5000
```

---

## Database Overview

**File**: `museum.db` (SQLite)

### Tables Structure

#### 1. **customers** 
Stores customer information
```javascript
{
    id: "UUID",
    firstName: String,
    lastName: String,
    email: String (UNIQUE),
    phoneNumber: String,
    password: String,
    role: "customer|manager",
    address: String,
    city: String,
    state: String,
    zipCode: String,
    createdAt: DateTime,
    updatedAt: DateTime
}
```

#### 2. **tickets**
Available ticket types and pricing
```javascript
{
    id: "UUID",
    name: String,
    type: "adult|child|senior|family|group",
    description: String,
    priceUSD: Number,
    priceINR: Number,
    maxVisitors: Number,
    currentVisitors: Number,
    availableSlots: Number,
    isActive: Boolean,
    createdAt: DateTime,
    updatedAt: DateTime
}
```

#### 3. **bookings**
Customer ticket bookings
```javascript
{
    id: "UUID",
    customerId: "FK -> customers.id",
    customerName: String,
    customerEmail: String,
    phoneNumber: String,
    ticketId: "FK -> tickets.id",
    ticketName: String,
    ticketType: String,
    visitDate: String (YYYY-MM-DD),
    visitTime: String,
    ticketCount: Number,
    totalPriceUSD: Number,
    totalPriceINR: Number,
    status: "pending|confirmed|cancelled",
    bookingReference: String,
    specialRequirements: String,
    createdAt: DateTime,
    updatedAt: DateTime
}
```

#### 4. **payments**
Payment records for bookings
```javascript
{
    id: "UUID",
    bookingId: "FK -> bookings.id",
    customerId: "FK -> customers.id",
    paymentMethod: "upi|card|cash|netbanking",
    amountUSD: Number,
    amountINR: Number,
    status: "pending|completed|failed",
    transactionId: String,
    upiId: String,
    cardLastFour: String,
    cardBrand: String,
    referenceNumber: String,
    failureReason: String,
    paymentDate: DateTime,
    completedDate: DateTime,
    createdAt: DateTime,
    updatedAt: DateTime
}
```

#### 5. **exhibitions**
Current and upcoming exhibitions
```javascript
{
    id: "UUID",
    name: String,
    description: String,
    category: "history|art|technology|natural|culture",
    startDate: String,
    endDate: String,
    location: String,
    imageUrl: String,
    isActive: Boolean,
    createdAt: DateTime,
    updatedAt: DateTime
}
```

#### 6. **announcements**
Museum announcements and notifications
```javascript
{
    id: "UUID",
    title: String,
    content: String,
    type: "info|announcement|promotion|alert",
    priority: "high|normal|low",
    isActive: Boolean,
    createdAt: DateTime,
    updatedAt: DateTime
}
```

#### 7. **audit_logs**
System audit trail
```javascript
{
    id: "UUID",
    userId: String,
    action: String,
    entityType: String,
    entityId: String,
    details: String,
    ipAddress: String,
    createdAt: DateTime
}
```

#### 8. **feedback**
Customer feedback and reviews
```javascript
{
    id: "UUID",
    customerId: "FK -> customers.id",
    customerName: String,
    customerEmail: String,
    rating: Number (1-5),
    comment: String,
    category: String,
    status: "new|reviewed|resolved",
    createdAt: DateTime,
    updatedAt: DateTime
}
```

---

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### 📋 BOOKING ENDPOINTS

#### Create Booking
```
POST /api/bookings
Content-Type: application/json

Request:
{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "phoneNumber": "+91-9876543210",
    "ticketName": "Adult General Admission",
    "ticketType": "adult",
    "visitDate": "2026-04-20",
    "visitTime": "10:00 AM",
    "ticketCount": 2,
    "totalPriceUSD": 40,
    "totalPriceINR": 3340,
    "status": "pending",
    "payment": {
        "method": "upi",
        "upiId": "user@upi"
    }
}

Response:
{
    "success": true,
    "bookingId": "uuid",
    "message": "Booking created successfully"
}
```

#### Get All Bookings
```
GET /api/bookings
Authorization: Manager only

Response:
{
    "success": true,
    "data": [
        {
            "id": "uuid",
            "customerName": "John Doe",
            "customerEmail": "john@example.com",
            "ticketType": "adult",
            "status": "confirmed",
            "paymentMethod": "upi",
            "paymentStatus": "completed",
            ...
        }
    ]
}
```

#### Get Booking by ID
```
GET /api/bookings/:id

Response:
{
    "success": true,
    "data": { ... booking details ... }
}
```

#### Get Bookings by Email
```
GET /api/bookings/email/:email

Response:
{
    "success": true,
    "data": [ ... bookings for customer ... ]
}
```

#### Update Booking Status
```
PUT /api/bookings/:id/status
Content-Type: application/json

Request:
{
    "status": "confirmed"
}

Response:
{
    "success": true,
    "message": "Booking status updated"
}
```

#### Delete Booking
```
DELETE /api/bookings/:id

Response:
{
    "success": true,
    "message": "Booking and associated payments deleted"
}
```

---

### 💳 PAYMENT ENDPOINTS

#### Get All Payments
```
GET /api/payments
Authorization: Manager only

Response:
{
    "success": true,
    "data": [
        {
            "id": "uuid",
            "bookingId": "uuid",
            "customerName": "John Doe",
            "paymentMethod": "upi",
            "amount": 40,
            "amountINR": 3340,
            "status": "completed",
            ...
        }
    ]
}
```

#### Get Payment by ID
```
GET /api/payments/:id

Response:
{
    "success": true,
    "data": { ... payment details ... }
}
```

#### Get Payments by Booking
```
GET /api/payments-by-booking/:bookingId

Response:
{
    "success": true,
    "data": [ ... payments for booking ... ]
}
```

#### Update Payment Status
```
PUT /api/payments/:id/status
Content-Type: application/json

Request:
{
    "status": "completed"
}

Response:
{
    "success": true,
    "message": "Payment status updated"
}
```

---

### 🎫 TICKET ENDPOINTS

#### Get All Tickets
```
GET /api/tickets

Response:
{
    "success": true,
    "data": [
        {
            "id": "uuid",
            "name": "Adult General Admission",
            "type": "adult",
            "priceUSD": 20,
            "priceINR": 1670,
            "availableSlots": 500,
            ...
        }
    ],
    "count": 5
}
```

#### Get Ticket by ID
```
GET /api/tickets/:id

Response:
{
    "success": true,
    "data": { ... ticket details ... }
}
```

---

### 🎨 EXHIBITION ENDPOINTS

#### Get All Exhibitions
```
GET /api/exhibitions

Response:
{
    "success": true,
    "data": [
        {
            "id": "uuid",
            "name": "Ancient Egypt Collection",
            "category": "history",
            "location": "Wing A, Ground Floor",
            "startDate": "2026-01-01",
            "endDate": "2026-12-31",
            ...
        }
    ],
    "count": 5
}
```

---

### 📢 ANNOUNCEMENT ENDPOINTS

#### Get All Announcements
```
GET /api/announcements

Response:
{
    "success": true,
    "data": [
        {
            "id": "uuid",
            "title": "New Exhibition Opening",
            "content": "...",
            "type": "announcement",
            "priority": "high",
            ...
        }
    ],
    "count": 3
}
```

---

### 👥 CUSTOMER ENDPOINTS

#### Get All Customers
```
GET /api/customers
Authorization: Manager only

Response:
{
    "success": true,
    "data": [ ... customers list ... ],
    "count": 10
}
```

#### Get Customer by Email
```
GET /api/customers/email/:email

Response:
{
    "success": true,
    "data": { ... customer details ... }
}
```

---

### 📊 STATISTICS ENDPOINTS

#### Get Overall Statistics
```
GET /api/statistics

Response:
{
    "success": true,
    "data": {
        "bookings": {
            "totalBookings": 100,
            "confirmedBookings": 85,
            "pendingBookings": 15,
            "cancelledBookings": 0,
            "totalRevenue": 167000,
            "totalTicketsSold": 250
        },
        "payments": {
            "totalPayments": 85,
            "completedPayments": 85,
            "pendingPayments": 0,
            "failedPayments": 0,
            "totalRevenueINR": 167000,
            "totalRevenueUSD": 2000
        },
        "summary": { ... }
    }
}
```

#### Get Daily Statistics
```
GET /api/statistics/daily/:date
Example: /api/statistics/daily/2026-04-16

Response:
{
    "success": true,
    "date": "2026-04-16",
    "data": {
        "bookingsCount": 5,
        "ticketsSold": 10,
        "revenueINR": 10000
    }
}
```

---

### 🤖 CHATBOT ENDPOINT

#### Process Chatbot Message
```
POST /api/chatbot
Content-Type: application/json

Request:
{
    "message": "What are ticket prices?",
    "userEmail": "user@example.com" (optional)
}

Response:
{
    "success": true,
    "message": "Bot's response here...",
    "timestamp": "2026-04-16T10:30:00Z"
}
```

---

### 🏥 HEALTH CHECK

#### Server Status
```
GET /api/health

Response:
{
    "success": true,
    "message": "Server is running",
    "timestamp": "2026-04-16T10:30:00Z",
    "database": "museum.db",
    "endpoints": { ... list of all endpoints ... }
}
```

---

## Seed Data

The database is automatically seeded with sample data on first run:

### Sample Customers
- **Rajesh Kumar** (rajesh.kumar@email.com)
- **Priya Singh** (priya.singh@email.com)
- **Amit Patel** (amit.patel@email.com)
- **Neha Sharma** (neha.sharma@email.com)
- **Manager Admin** (manager@museum.com)

### Sample Tickets
- Adult General Admission: ₹1,670
- Child Ticket: ₹835
- Senior Ticket: ₹1,252.50
- Family Package: ₹4,175
- Group (10+): ₹1,503

### Sample Exhibitions
- Ancient Egypt Collection
- Modern Art Gallery
- Interactive Technology Zone
- Natural History Section
- Cultural Heritage Wing

### Sample Bookings & Payments
- 4 sample bookings with various statuses
- Corresponding payments with different methods (UPI, Card, Cash)

---

## Configuration

### Real UPI Integration
**UPI ID**: `maharshipatel01102005@okaxis`

### Currency Exchange Rate
**1 USD = ₹83.50**

---

## Security Features

1. **Foreign Key Constraints**: Enabled on all data relationships
2. **Database Indexes**: Created for frequently queried fields
3. **Unique Constraints**: Email field is unique in customers table
4. **Data Validation**: All inputs are validated before database operations
5. **Error Handling**: Comprehensive error handling with meaningful messages
6. **Promise-based Queries**: All database operations use async/await pattern

---

## Performance

### Database Optimization
- Indexes created on:
  - bookings(customerId)
  - bookings(customerEmail)
  - bookings(visitDate)
  - payments(bookingId)
  - payments(customerId)

### Query Performance
- LEFT JOINs for efficient data retrieval
- WHERE clause filtering
- ORDER BY for sorting results
- COUNT and SUM for aggregations

---

## Error Handling

All API endpoints return consistent error responses:

```javascript
{
    "success": false,
    "error": "Error message",
    "details": "Additional details if available"
}
```

HTTP Status Codes:
- `200`: Success
- `400`: Bad Request (invalid input)
- `404`: Not Found
- `500`: Server Error

---

## Logging

Server logs important events to console:
- ✅ Table initialization
- ✅ Data seeding
- 🌱 Database operations
- ❌ Errors (with details)
- 📊 Statistics queries

---

## Deployment

### Production Checklist
- [ ] Change database path to secure location
- [ ] Add authentication/authorization
- [ ] Enable HTTPS/SSL
- [ ] Set up backup strategy
- [ ] Configure logging service
- [ ] Add rate limiting
- [ ] Enable CORS restrictions
- [ ] Set up error tracking (Sentry)
- [ ] Configure email notifications
- [ ] Set up monitoring

---

## Troubleshooting

### Database Issues
**Problem**: "database is locked"
**Solution**: Close other database connections, restart server

### Port Already in Use
**Problem**: "EADDRINUSE: address already in use :::5000"
**Solution**: `lsof -i :5000` and kill the process, or use different port

### Module Not Found
**Problem**: Cannot find module 'sqlite3'
**Solution**: Run `npm install`

### Seed Data Not Appearing
**Problem**: Sample data not visible
**Solution**: Delete `museum.db` file and restart server

---

## File Structure

```
├── server.js                 # Express server & API endpoints
├── database.js               # SQLite database setup & queries
├── chatbot.js               # Chatbot knowledge base & responses
├── package.json             # Dependencies
├── museum.db                # SQLite database file
├── customer-dashboard.html  # Customer UI
├── manager-dashboard.html   # Manager UI
└── README files             # Documentation
```

---

## Environment Variables (Optional)

```bash
PORT=5000
DATABASE_PATH=./museum.db
NODE_ENV=production
API_URL=http://localhost:5000/api
```

---

## Support & Maintenance

For issues or questions:
1. Check troubleshooting section
2. Review error logs in console
3. Check API documentation above
4. Review database schema
5. Contact support

---

**Version**: 1.0  
**Last Updated**: April 16, 2026  
**Status**: Production Ready ✅
