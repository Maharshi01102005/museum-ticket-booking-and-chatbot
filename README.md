# Museum Ticket Booking System - Setup & Deployment Guide

## 📋 Overview

This is a complete museum ticket booking system with:
- **Frontend**: HTML/CSS/JavaScript (Customer & Manager Dashboards)
- **Backend**: Node.js Express Server
- **Database**: SQLite for persistent data storage
- **Payment Integration**: UPI, Credit Card, and Cash payment options

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Install Dependencies

```bash
cd "c:\Users\mahar\OneDrive\Desktop\17 final"
npm install
```

This will install:
- `express` - Web framework
- `sqlite3` - Database
- `cors` - Cross-origin requests
- `body-parser` - Parse request bodies
- `uuid` - Generate unique IDs

### Step 2: Start the Backend Server

```bash
npm start
```

Or for development:
```bash
node server.js
```

You should see:
```
✅ Server running on http://localhost:5000
📊 API endpoints available at http://localhost:5000/api
```

### Step 3: Access the Application

Open your browser and navigate to:
- **Customer Dashboard**: `http://localhost:5000/customer-dashboard.html`
- **Manager Dashboard**: `http://localhost:5000/manager-dashboard.html`
- **Login/Register**: `http://localhost:5000/login.html`

---

## 📊 Features

### Customer Dashboard
- 🎫 Book museum tickets with flexible options
- 💳 Multiple payment methods:
  - **UPI**: Scan QR code (maharshipatel01102005@okaxis)
  - **Credit/Debit Card**: Full card details validation
  - **Cash**: Pay at museum entrance
- 📋 View booking history
- ✏️ Edit or cancel bookings
- 💬 AI Chatbot for assistance

### Manager Dashboard
- 📊 View all bookings and payments
- 📈 Statistics and analytics
- 📅 Calendar view of bookings
- 🔍 Search and filter bookings
- ✏️ Edit booking details
- 🗑️ Cancel bookings

---

## 🗄️ Database Schema

### bookings Table
```
id (Text, Primary Key)
customerId (Text)
customerName (Text)
customerEmail (Text)
phoneNumber (Text)
ticketName (Text)
ticketType (Text)
visitDate (Text)
visitTime (Text)
ticketCount (Integer)
totalPrice (Real)
totalPriceINR (Real)
status (Text) - pending/confirmed/cancelled
bookingDate (Text)
createdAt (DateTime)
updatedAt (DateTime)
```

### payments Table
```
id (Text, Primary Key)
bookingId (Text, Foreign Key)
paymentMethod (Text) - upi/card/cash
amount (Real)
amountINR (Real)
status (Text) - completed/failed/pending
transactionId (Text)
cardLastFour (Text)
upiId (Text)
paymentDate (Text)
createdAt (DateTime)
```

---

## 🔌 API Endpoints

### Bookings

#### Create Booking
```
POST /api/bookings
Content-Type: application/json

{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "phoneNumber": "9876543210",
  "ticketName": "Adult General Admission",
  "ticketType": "adult",
  "visitDate": "2026-04-20",
  "visitTime": "10:00",
  "ticketCount": 2,
  "totalPrice": 40,
  "totalPriceINR": 3340,
  "status": "pending",
  "payment": {
    "method": "upi",
    "status": "completed",
    "upiId": "maharshipatel01102005@okaxis"
  }
}
```

#### Get All Bookings
```
GET /api/bookings
```

#### Get Booking by ID
```
GET /api/bookings/:id
```

#### Get Bookings by Customer Email
```
GET /api/bookings/email/:email
```

#### Update Booking Status
```
PUT /api/bookings/:id/status
Content-Type: application/json

{
  "status": "confirmed"
}
```

#### Delete Booking
```
DELETE /api/bookings/:id
```

### Statistics

#### Get Booking Statistics
```
GET /api/statistics
```

Response:
```json
{
  "totalBookings": 10,
  "confirmedBookings": 8,
  "pendingBookings": 1,
  "cancelledBookings": 1,
  "totalRevenue": 33400
}
```

### Payments

#### Record Payment
```
POST /api/payments
Content-Type: application/json

{
  "bookingId": "BK123456",
  "amount": 20,
  "amountINR": 1670,
  "paymentMethod": "upi",
  "status": "completed",
  "upiId": "maharshipatel01102005@okaxis"
}
```

---

## 💾 Data Storage

### Local Storage (Client-side backup)
- `user` - Logged-in user info
- `isLoggedIn` - Login status
- `museumBookings` - All bookings (backup)
- `changeHistory` - Change audit log

### SQLite Database (Server-side persistent)
- `bookings.db` - SQLite database file in project root
- Contains all booking and payment records
- Survives server restart

---

## 🔒 Security Notes

The system includes basic validation for:
- Card number format (13+ digits)
- Expiry date format (MM/YY)
- CVV length (3-4 digits)
- Email validation
- Phone number validation

**For Production:**
- Use HTTPS instead of HTTP
- Add JWT authentication
- Implement rate limiting
- Use environment variables for secrets
- Add database encryption
- Implement proper PCI-DSS compliance for card payments

---

## 🚢 Deployment

### Option 1: Local Network (Development)

1. **Start Backend**:
   ```bash
   npm start
   ```

2. **Access from Another Machine**:
   - Find your local IP: `ipconfig` (Windows) or `ifconfig` (Linux/Mac)
   - Access: `http://YOUR_IP:5000/customer-dashboard.html`

### Option 2: Cloud Deployment (Heroku, Replit, etc.)

#### Heroku Deployment
1. Install Heroku CLI
2. Create `Procfile`:
   ```
   web: node server.js
   ```
3. Deploy:
   ```bash
   heroku login
   heroku create your-app-name
   git push heroku main
   ```

#### Vercel/Netlify (Frontend Only)
- Requires backend to be deployed separately
- Update API_URL in HTML files to deployed backend URL

### Option 3: Docker

Create `Dockerfile`:
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t museum-booking .
docker run -p 5000:5000 museum-booking
```

---

## 📱 Testing the System

### Test Flow:
1. **Register**: Go to `login.html`, create new account
2. **Book Ticket**: Click "Book New Ticket" on dashboard
3. **Select Payment**: Choose UPI/Card/Cash
4. **Confirm**: Complete payment process
5. **View Booking**: See in "My Bookings" section
6. **Manager View**: Use manager dashboard to see all bookings

### Test Data:

**Customer Account:**
- Email: customer@museum.com
- Password: customer123

**Manager Account:**
- Email: manager@museum.com
- Password: manager123

---

## 🐛 Troubleshooting

### Backend not connecting
- Check if server is running: `http://localhost:5000/api/health`
- Verify port 5000 is not in use
- Check CORS settings in server.js

### Database issues
- Delete `bookings.db` to reset database
- Check database.js for schema errors

### Data not saving
- Check browser console for errors (F12)
- Verify backend API responses
- Check localStorage for local backup

---

## 📞 Support

For issues or questions:
1. Check console logs (F12 → Console)
2. Check server logs in terminal
3. Verify API endpoints are accessible
4. Check database connection

---

## 📄 File Structure

```
17 final/
├── server.js              # Express server
├── database.js            # SQLite functions
├── package.json           # Dependencies
├── bookings.db            # SQLite database (auto-created)
├── customer-dashboard.html # Customer interface
├── manager-dashboard.html  # Manager interface
├── login.html             # Authentication
├── register.html          # User registration
├── employee-dashboard.html # Employee interface
├── customer-support.html   # Support page
├── faq.html               # FAQ page
└── README.md              # This file
```

---

## 🎉 You're Ready!

Your Museum Booking System is fully set up and deployable. Start with local testing, then deploy to production when ready.

Happy booking! 🎫
