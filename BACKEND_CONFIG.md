# Backend Configuration Guide

## Environment Setup

### 1. Database Configuration

**File**: `database.js`

Current Settings:
```javascript
const dbPath = path.join(__dirname, 'museum.db');
```

Change to custom path:
```javascript
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, 'museum.db');
```

### 2. Server Configuration

**File**: `server.js`

Current Port:
```javascript
const PORT = 5000;
```

Change via environment:
```javascript
const PORT = process.env.PORT || 5000;
```

### 3. API Configuration

**Customer Dashboard**: 
```javascript
const API_URL = 'http://localhost:5000/api';
```

**Manager Dashboard**:
```javascript
const API_URL = 'http://localhost:5000/api';
```

For Production:
```javascript
const API_URL = process.env.API_URL || 'https://your-domain.com/api';
```

### 4. Currency Configuration

**Exchange Rate** (in chatbot.js):
```javascript
const USD_TO_INR = 83.50;  // 1 USD = ₹83.50
```

### 5. Real Payment UPI

**UPI ID**:
```
maharshipatel01102005@okaxis
```

### 6. Ticket Pricing

In `database.js`, adjust seedInitialData():
```javascript
const tickets = [
    {
        name: 'Adult General Admission',
        priceUSD: 20,
        priceINR: 1670,
        maxVisitors: 500,
        availableSlots: 500
    },
    // ... more tickets
];
```

### 7. Database Seed Configuration

To skip automatic seeding:
```javascript
// In database.js, comment out in seedInitialData():
if (bookingCount > 0) {
    console.log('✅ Database already has data, skipping seed');
    return;  // Auto-skip if data exists
}
```

To force re-seeding:
1. Delete `museum.db` file
2. Restart server
3. Data will be re-seeded automatically

---

## CORS Configuration

**File**: `server.js`

Current:
```javascript
app.use(cors());
```

Restrict CORS (Production):
```javascript
const corsOptions = {
    origin: ['http://localhost:5000', 'https://your-domain.com'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));
```

---

## Request/Response Configuration

### JSON Parsing Limit

**File**: `server.js`

Current:
```javascript
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
```

Increase for large payloads:
```javascript
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
```

---

## Authentication Configuration (Optional)

Example JWT setup:
```javascript
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(401).json({ error: 'Access token required' });
    
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
}

// Use on protected routes:
app.get('/api/bookings', authenticateToken, async (req, res) => {
    // Only manager can access
    if (req.user.role !== 'manager') {
        return res.status(403).json({ error: 'Manager access required' });
    }
    // ... rest of endpoint
});
```

---

## Logging Configuration

### Basic Logging

Current setup uses `console.log`. For production, use Winston or Bunyan:

```javascript
const winston = require('winston');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.json(),
    transports: [
        new winston.transports.File({ filename: 'error.log', level: 'error' }),
        new winston.transports.File({ filename: 'combined.log' })
    ]
});

// Usage:
logger.info('Booking created', { bookingId: id });
logger.error('Database error', { error: err });
```

---

## Email Configuration (Optional)

Add to `server.js`:
```javascript
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Send confirmation email
async function sendBookingConfirmation(email, bookingId) {
    await transporter.sendMail({
        from: 'noreply@museum.com',
        to: email,
        subject: 'Booking Confirmed',
        html: `<h1>Your booking #${bookingId} is confirmed</h1>`
    });
}
```

---

## Rate Limiting Configuration

Add to `server.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 100                     // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## Database Backup Configuration

Auto-backup script:
```javascript
const fs = require('fs');
const path = require('path');

function backupDatabase() {
    const timestamp = new Date().toISOString();
    const backupPath = path.join(__dirname, `backups/museum-${timestamp}.db`);
    
    fs.copyFileSync(
        path.join(__dirname, 'museum.db'),
        backupPath
    );
    
    console.log(`Database backed up to ${backupPath}`);
}

// Run daily
setInterval(backupDatabase, 24 * 60 * 60 * 1000);
```

---

## Environment Variables Template

Create `.env` file:
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_PATH=./museum.db

# API
API_URL=http://localhost:5000/api

# JWT (if using authentication)
JWT_SECRET=your-secret-key-here

# Email (if using email service)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Currency
USD_TO_INR=83.50

# Real UPI
REAL_UPI_ID=maharshipatel01102005@okaxis
```

Load in `server.js`:
```javascript
require('dotenv').config();

const PORT = process.env.PORT || 5000;
const API_URL = process.env.API_URL || 'http://localhost:5000/api';
```

---

## Production Deployment Checklist

### Security
- [ ] Remove console.logs in production
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS origins
- [ ] Hash passwords before storing
- [ ] Implement rate limiting
- [ ] Add request validation
- [ ] Enable helmet.js for headers
- [ ] Sanitize user inputs

### Performance
- [ ] Enable database connection pooling
- [ ] Add caching (Redis)
- [ ] Use CDN for static files
- [ ] Implement query optimization
- [ ] Add database indexes (already done)
- [ ] Enable gzip compression

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Enable performance monitoring
- [ ] Set up log aggregation
- [ ] Configure alerts
- [ ] Monitor database performance

### Backup & Recovery
- [ ] Daily database backups
- [ ] Backup retention policy
- [ ] Test restore procedure
- [ ] Document recovery process

---

## Docker Configuration (Optional)

Create `Dockerfile`:
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

`docker-compose.yml`:
```yaml
version: '3.8'

services:
  museum-api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - PORT=5000
      - DATABASE_PATH=/data/museum.db
    volumes:
      - ./data:/data
    restart: unless-stopped
```

Run:
```bash
docker-compose up -d
```

---

## Version Info

- **Node.js**: 16+
- **Express**: 4.18+
- **SQLite3**: 5.0+
- **UUID**: 9.0+

---

## Support

For configuration issues:
1. Check error messages in console
2. Review logs for details
3. Verify file paths exist
4. Check environment variables
5. Ensure dependencies are installed

---

**Last Updated**: April 16, 2026
