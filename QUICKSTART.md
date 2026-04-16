# 🚀 QUICK START GUIDE

## Installation (5 minutes)

### Step 1: Open Terminal
```bash
# Navigate to project directory
cd "c:\Users\mahar\OneDrive\Desktop\17 final"
```

### Step 2: Install Dependencies
```bash
npm install
```

Wait for all packages to install. You should see: ✅ added XX packages

### Step 3: Start Server
```bash
npm start
```

You should see:
```
✅ Server running on http://localhost:5000
📊 API endpoints available at http://localhost:5000/api
```

---

## Access the Application

### Customer Portal
**URL**: http://localhost:5000/customer-dashboard.html

### Manager Portal
**URL**: http://localhost:5000/manager-dashboard.html

### Login Page
**URL**: http://localhost:5000/login.html

---

## Test Credentials

### Customer Account
- **Email**: customer@museum.com
- **Password**: customer123

### Manager Account
- **Email**: manager@museum.com
- **Password**: manager123

---

## Features Available

✅ **Booking System**
- Select ticket type (Adult, Child, Senior, Family)
- Choose visit date & time
- Multiple quantity support

✅ **Payment Options**
- 📱 **UPI**: Scan QR code (maharshipatel01102005@okaxis)
- 💳 **Credit Card**: Full form validation
- 💰 **Cash**: Pay at entrance

✅ **Manager Dashboard**
- View all bookings in real-time
- See payment details
- Statistics & analytics
- Search & filter capability
- Edit/cancel bookings

✅ **Data Persistence**
- SQLite database (server-side)
- Local storage backup (client-side)
- Survives server restart

---

## Troubleshooting

**Issue**: "Cannot find module 'express'"
**Solution**: Run `npm install` first

**Issue**: "Port 5000 already in use"
**Solution**: Change port in server.js or kill process using port 5000

**Issue**: No bookings showing in manager dashboard
**Solution**: 
1. Restart server
2. Create a new booking first
3. Check browser console (F12) for errors

**Issue**: Payment QR code not loading
**Solution**: Check internet connection, verify localhost:5000 is running

---

## Database Location
SQLite database file: `bookings.db` (auto-created in project folder)

---

## Stop Server
Press **Ctrl + C** in terminal

---

## Next Steps
1. Test booking a ticket as customer
2. Check manager dashboard for the booking
3. Try different payment methods
4. Read "README.md" for full documentation
5. Deploy to cloud when ready

---

**Need Help?**
Check the full README.md file for:
- Detailed API documentation
- Deployment instructions
- Database schema
- Security recommendations
