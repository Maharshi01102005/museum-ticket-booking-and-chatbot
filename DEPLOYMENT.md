# Deployment Guide - Museum Booking System

## 📋 Table of Contents
1. [Local Development](#local-development)
2. [Heroku Deployment](#heroku-deployment)
3. [Vercel/Netlify Deployment](#vercelnetlify)
4. [Docker Deployment](#docker)
5. [AWS Deployment](#aws)
6. [Production Checklist](#production-checklist)

---

## Local Development

### Prerequisites
- Node.js v14+ installed
- npm installed

### Setup Steps

1. **Install Dependencies**
```bash
cd "c:\Users\mahar\OneDrive\Desktop\17 final"
npm install
```

2. **Start Backend Server**
```bash
npm start
```

3. **Access Application**
- Customer: http://localhost:5000/customer-dashboard.html
- Manager: http://localhost:5000/manager-dashboard.html

### Database
SQLite database automatically created at: `bookings.db`

---

## Heroku Deployment

### Prerequisites
- Heroku account (free tier available)
- Heroku CLI installed

### Deployment Steps

1. **Login to Heroku**
```bash
heroku login
```

2. **Create Procfile** (if not exists)
```bash
# Create file named "Procfile" (no extension)
web: node server.js
```

3. **Create .gitignore** (if not exists)
```bash
node_modules/
bookings.db
.env
```

4. **Initialize Git** (if not exists)
```bash
git init
git add .
git commit -m "Initial commit"
```

5. **Create Heroku App**
```bash
heroku create your-app-name
```

6. **Deploy**
```bash
git push heroku main
```

7. **View Logs**
```bash
heroku logs --tail
```

### Update Frontend URLs
In customer-dashboard.html and manager-dashboard.html, change:
```javascript
const API_URL = 'https://your-app-name.herokuapp.com/api';
```

### Heroku Database
SQLite on Heroku persists in dyno filesystem but resets on dyno restart.
For production, consider using:
- **PostgreSQL** (add-on available)
- **MongoDB Atlas** (MongoDB Cloud)
- **AWS RDS**

---

## Vercel/Netlify

### Note
Vercel/Netlify are frontend hosting platforms. For backend:
1. Deploy backend separately to Heroku/AWS/Railway
2. Update API URLs in frontend
3. Deploy frontend to Vercel/Netlify

### Vercel Deployment (Frontend)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd "c:\Users\mahar\OneDrive\Desktop\17 final"
vercel
```

3. **Update API URLs**
Change API_URL to your deployed backend URL

### Netlify Deployment (Frontend)

1. **Create netlify.toml**
```toml
[build]
  command = "npm run build"
  publish = "."
```

2. **Drag & Drop or Git**
- Connect GitHub repository
- Auto-deploy on each push

3. **Update API URLs**
Set environment variables in Netlify dashboard

---

## Docker

### Prerequisites
- Docker installed
- Docker Hub account (for pushing images)

### Steps

1. **Create Dockerfile**
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

2. **Create .dockerignore**
```
node_modules
bookings.db
.git
.gitignore
README.md
```

3. **Build Image**
```bash
docker build -t museum-booking:latest .
```

4. **Run Container**
```bash
docker run -p 5000:5000 museum-booking:latest
```

### Docker Compose (Local Network)

Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
    volumes:
      - ./bookings.db:/app/bookings.db
```

Run:
```bash
docker-compose up
```

### Push to Registry

```bash
docker tag museum-booking:latest yourusername/museum-booking:latest
docker push yourusername/museum-booking:latest
```

---

## AWS Deployment

### Option 1: EC2 (Elastic Compute Cloud)

1. **Launch EC2 Instance**
   - OS: Ubuntu 20.04 LTS
   - Instance Type: t3.micro (free tier)

2. **SSH into Instance**
```bash
ssh -i key.pem ubuntu@your-instance-ip
```

3. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Clone Repository**
```bash
git clone your-repo-url
cd museum-booking
npm install
```

5. **Run with PM2** (Process Manager)
```bash
sudo npm install -g pm2
pm2 start server.js --name "museum-booking"
pm2 startup
```

6. **Setup Reverse Proxy** (Nginx)
```bash
sudo apt-get install nginx
# Configure nginx to proxy to localhost:5000
```

### Option 2: Elastic Beanstalk (Simpler)

1. **Install EB CLI**
```bash
pip install awsebcli
```

2. **Initialize**
```bash
eb init -p "Node.js 16 running on 64bit Amazon Linux 2"
```

3. **Deploy**
```bash
eb create museum-booking
eb deploy
```

### Option 3: ECS (Container Service)

Use Docker image with ECS for container orchestration

---

## Production Checklist

### Security
- [ ] Change all default passwords
- [ ] Use HTTPS (SSL Certificate)
- [ ] Enable CORS only for allowed origins
- [ ] Implement JWT authentication
- [ ] Use environment variables for secrets
- [ ] Add rate limiting
- [ ] Implement CSRF protection
- [ ] Validate all inputs
- [ ] Use parameterized queries

### Performance
- [ ] Enable caching
- [ ] Use CDN for static files
- [ ] Optimize database queries
- [ ] Add monitoring/logging
- [ ] Setup error tracking
- [ ] Load testing completed

### Database
- [ ] Setup database backups
- [ ] Enable connection pooling
- [ ] Monitor database performance
- [ ] Plan data retention policy
- [ ] Encrypt sensitive data

### Operations
- [ ] Setup monitoring (DataDog, New Relic, etc.)
- [ ] Configure alerts
- [ ] Document deployment process
- [ ] Plan disaster recovery
- [ ] Setup CI/CD pipeline
- [ ] Version control setup
- [ ] Logging centralized

### Compliance
- [ ] PCI-DSS compliance (if handling cards)
- [ ] GDPR compliance (if handling EU data)
- [ ] Data privacy policy
- [ ] Terms of service

---

## Environment Variables (Production)

Create `.env` file:
```
NODE_ENV=production
PORT=5000
DB_PATH=/data/bookings.db
PAYMENT_UPI_ID=maharshipatel01102005@okaxis
JWT_SECRET=your-secure-random-key
CORS_ORIGIN=https://yourdomain.com
```

---

## Monitoring & Logging

### Recommended Services
- **Monitoring**: Datadog, New Relic, AWS CloudWatch
- **Error Tracking**: Sentry, Rollbar
- **Logging**: LogDNA, Papertrail
- **Performance**: GTmetrix, Pingdom

### Basic Node.js Logging
```javascript
// In server.js
const fs = require('fs');
const logFile = fs.createWriteStream('./logs/app.log', { flags: 'a' });

app.use((req, res, next) => {
    logFile.write(`${new Date().toISOString()} ${req.method} ${req.url}\n`);
    next();
});
```

---

## Rollback Procedure

### Heroku
```bash
heroku releases
heroku rollback v4
```

### Git-based
```bash
git revert <commit-hash>
git push
```

---

## Support URLs After Deployment

### Local
- Frontend: http://localhost:5000
- API: http://localhost:5000/api/health

### Heroku
- Frontend: https://your-app-name.herokuapp.com
- API: https://your-app-name.herokuapp.com/api/health

### Custom Domain
- Frontend: https://yourdomain.com
- API: https://api.yourdomain.com/api/health

---

## Common Issues & Solutions

### Issue: Database file too large
**Solution**: Implement archiving/cleanup logic

### Issue: High memory usage
**Solution**: Add caching, optimize queries, increase RAM

### Issue: CORS errors
**Solution**: Check CORS_ORIGIN environment variable

### Issue: Database locks
**Solution**: Use connection pooling, implement queue system

### Issue: Slow API responses
**Solution**: Add database indexes, implement caching

---

**Happy Deploying! 🚀**
