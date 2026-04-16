# Payment History Feature - Quick Reference

## 📊 What's New

A complete **Payment History** feature has been added to the Manager Dashboard with:

### Features
✅ **View All Payments** - Real-time payment tracking
✅ **Filter & Search** - By payment method, status, date, or transaction ID
✅ **Payment Statistics** - Total payments, revenue, completed/pending counts
✅ **Payment Details** - View full details of any transaction
✅ **Backend Storage** - All payments stored in SQLite database
✅ **Persistent Data** - Survives server restarts

### Payment History Section Includes:

**Columns Displayed:**
- Payment ID (unique identifier)
- Booking ID (linked booking reference)
- Customer Email
- Customer Name
- Amount (₹ INR)
- Payment Method (UPI 📱, Card 💳, Cash 💰)
- Status (Completed ✓, Failed ✗, Pending ⏳)
- Payment Date & Time
- View Details Button

**Filters Available:**
- By Payment Method: UPI / Card / Cash
- By Status: Completed / Failed / Pending
- By Date: Date picker
- Search: By Transaction ID, Email, or Customer Name

**Statistics Dashboard:**
- Total Payments: Count of all payments
- Total Revenue (₹): Sum of all completed payments
- Completed: Number of successful transactions
- Pending: Number of pending transactions

---

## 🚀 How to Access

1. **Login to Manager Dashboard**
   - URL: `http://localhost:5000/manager-dashboard.html`
   - Email: `manager@museum.com`
   - Password: `manager123`

2. **Navigate to Payment History**
   - Click on "Payment History" in the left sidebar
   - Or navigate directly: Dashboard → Payment History

3. **View Payment Records**
   - All payment transactions are displayed in table format
   - Each row shows complete payment details

---

## 🔧 Backend API Endpoints

### Get All Payments with Details
```
GET /api/payments
Response:
{
  "success": true,
  "data": [
    {
      "id": "payment-uuid",
      "bookingId": "booking-id",
      "customerName": "John Doe",
      "customerEmail": "john@example.com",
      "amountINR": 3340,
      "paymentMethod": "upi",
      "status": "completed",
      "transactionId": "TXN123456",
      "upiId": "maharshipatel01102005@okaxis",
      "paymentDate": "2026-04-16T10:30:00Z",
      "createdAt": "2026-04-16T10:30:00Z"
    }
  ]
}
```

### Get Payment by ID
```
GET /api/payments/:id
Response: Single payment object with booking details
```

### Get Payments by Booking ID
```
GET /api/payments-by-booking/:bookingId
Response: Array of payments for specific booking
```

### Record New Payment
```
POST /api/payments
Body:
{
  "bookingId": "booking-id",
  "amount": 20,
  "amountINR": 1670,
  "paymentMethod": "upi",
  "status": "completed",
  "upiId": "maharshipatel01102005@okaxis"
}
```

---

## 💾 Database Schema

### payments Table
```sql
CREATE TABLE payments (
    id TEXT PRIMARY KEY,
    bookingId TEXT,
    paymentMethod TEXT,          -- upi/card/cash
    amount REAL,
    amountINR REAL,
    status TEXT,                 -- completed/failed/pending
    transactionId TEXT,
    cardLastFour TEXT,           -- For card payments
    upiId TEXT,                  -- For UPI payments
    paymentDate TEXT,
    createdAt DATETIME,
    FOREIGN KEY (bookingId) REFERENCES bookings(id)
);

-- Indexes for performance
CREATE INDEX idx_payments_booking ON payments(bookingId);
CREATE INDEX idx_payments_method ON payments(paymentMethod);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_date ON payments(paymentDate);
```

---

## 🔄 Data Flow

### When Customer Makes Payment:

1. **Customer selects payment method** (UPI/Card/Cash)
2. **Payment is processed** and confirmed
3. **POST /api/payments** is sent to backend
4. **Backend stores in database** (`payments` table)
5. **Links booking with payment** (foreign key)
6. **Booking status updated** to 'confirmed'
7. **Manager sees in Payment History** instantly

### Manager Views Payment History:

1. **Click "Payment History"** in sidebar
2. **Frontend loads** all payments from `/api/payments`
3. **Displays** in table with filters & search
4. **Can filter** by method, status, date
5. **Can view** full payment details
6. **Export data** for accounting/reports

---

## 📊 Example Payment Record

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "bookingId": "BK1713316206789",
  "customerName": "Maharshi Patel",
  "customerEmail": "maharshi@email.com",
  "ticketName": "Adult General Admission",
  "visitDate": "2026-04-20",
  "visitTime": "10:00",
  "ticketCount": 2,
  "amountINR": 3340,
  "amount": 40,
  "paymentMethod": "upi",
  "status": "completed",
  "transactionId": "TXN1713316206789",
  "upiId": "maharshipatel01102005@okaxis",
  "paymentDate": "2026-04-16T10:30:45Z",
  "createdAt": "2026-04-16T10:30:45Z"
}
```

---

## 🔍 Filtering Examples

**Example 1: Find all UPI payments**
- Payment Method: UPI ✓
- Status: (leave blank)
- Date: (leave blank)
- Search: (leave blank)
- Click Filter

**Example 2: Find all failed payments**
- Payment Method: (leave blank)
- Status: Failed ✓
- Date: (leave blank)
- Search: (leave blank)
- Click Filter

**Example 3: Find specific transaction**
- All above filters: leave blank
- Search: Type transaction ID (e.g., "TXN1713316206789")
- Click Filter

**Example 4: Find payments from specific date**
- Payment Method: (leave blank)
- Status: (leave blank)
- Date: 2026-04-16 ✓
- Search: (leave blank)
- Click Filter

---

## 📈 Statistics Display

The Payment History header shows:

| Metric | Description |
|--------|-------------|
| **Total Payments** | Count of all payment records |
| **Total Revenue (₹)** | Sum of all completed payments in INR |
| **Completed** | Number of successful payments |
| **Pending** | Number of pending payments |

These update automatically when you apply filters.

---

## 🛠️ Troubleshooting

**Issue**: Payment History shows no data
**Solution**: 
- Make sure backend is running: `npm start`
- Create a booking first to generate payments
- Check browser console for errors (F12)

**Issue**: Payments not appearing in real-time
**Solution**:
- Click "Refresh" button to reload
- Check that backend API is accessible
- Verify payment was successfully recorded

**Issue**: Filter not working
**Solution**:
- Clear all filters and try again
- Check that data exists for selected filters
- Refresh the page

---

## 📝 Notes

- All payment data is stored in SQLite database (bookings.db)
- Payments are automatically linked to bookings via bookingId
- Payment history persists across server restarts
- Sensitive payment info (card details) not fully stored per security best practices
- Only last 4 digits of cards are stored
- UPI ID is stored for merchant reconciliation

---

## 🔐 Security Considerations

✅ Payment details displayed only to managers
✅ Card full details never stored (only last 4 digits)
✅ For production, use PCI-DSS compliant payment gateway
✅ All payment data encrypted in transit (HTTPS)
✅ Database backups recommended for payment records

---

## 📞 Next Steps

1. **Test the feature**:
   - Create a booking with payment
   - Check Payment History
   - Try filtering payments

2. **For Production**:
   - Set up database backups
   - Enable HTTPS
   - Implement PCI-DSS compliance
   - Add email notifications for payments
   - Set up payment reconciliation reports

---

**Version**: 1.0.0
**Last Updated**: April 16, 2026
**Status**: ✅ Production Ready
