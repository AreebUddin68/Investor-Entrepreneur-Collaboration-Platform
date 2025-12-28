# Nexus Backend Deployment Guide

## Prerequisites
- Node.js 18+ 
- MongoDB instance (local or cloud)
- Stripe account (sandbox for testing)
- GitHub account for CI/CD

## Local Development

### 1. Clone and Setup
```bash
git clone <repo-url>
cd nexus-backend
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Run Locally
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## Docker Deployment

### Build Image
```bash
docker build -t nexus-backend:latest .
```

### Run Container
```bash
docker run -p 5000:5000 \
  -e MONGODB_URI="mongodb://..." \
  -e JWT_SECRET="your_secret" \
  -e STRIPE_SECRET_KEY="sk_test_..." \
  nexus-backend:latest
```

### Docker Compose
```bash
docker-compose up -d
```

## Render Deployment

### 1. Connect Repository
- Go to [render.com](https://render.com)
- Create new Web Service
- Connect your GitHub repo

### 2. Configure Environment
Add environment variables in Render dashboard:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing key
- `STRIPE_SECRET_KEY` - Stripe API key
- `CLIENT_URL` - Frontend URL

### 3. Deploy
- Push to main branch
- Render automatically deploys

## Heroku Deployment

### 1. Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

### 2. Create App
```bash
heroku create nexus-backend
```

### 3. Add MongoDB
```bash
heroku addons:create mongolab:sandbox
```

### 4. Set Environment Variables
```bash
heroku config:set JWT_SECRET="your_secret"
heroku config:set STRIPE_SECRET_KEY="sk_test_..."
```

### 5. Deploy
```bash
git push heroku main
```

## AWS Deployment

### Using EC2
1. Launch EC2 instance (Ubuntu 22.04)
2. Install Node.js and MongoDB
3. Clone repository
4. Configure environment variables
5. Run with PM2: `pm2 start src/server.ts --name nexus-backend`

### Using Elastic Beanstalk
```bash
eb init -p node.js-20 nexus-backend
eb create nexus-prod
eb deploy
```

## Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong `JWT_SECRET`
- [ ] Enable MongoDB authentication
- [ ] Configure CORS for frontend domain
- [ ] Set up SSL/HTTPS
- [ ] Enable rate limiting
- [ ] Configure logging and monitoring
- [ ] Set up backup strategy for database
- [ ] Test all payment flows with Stripe sandbox
- [ ] Set up CI/CD pipeline
- [ ] Monitor error logs with Sentry
- [ ] Configure uptime monitoring

## Monitoring & Logging

### Application Logs
```bash
# View logs locally
tail -f logs/error.log

# On production
heroku logs -t
```

### Database Monitoring
- Monitor MongoDB performance
- Set up automated backups
- Configure connection pooling

### Error Tracking
Integrate with Sentry:
```typescript
import * as Sentry from "@sentry/node"

Sentry.init({
  dsn: process.env.SENTRY_DSN,
})
```

## Troubleshooting

### Connection Issues
- Verify MONGODB_URI format
- Check network/firewall settings
- Ensure MongoDB is running

### JWT Errors
- Verify JWT_SECRET is consistent
- Check token expiration
- Validate token format

### Stripe Issues
- Verify API key is correct
- Check account permissions
- Test with sandbox keys first

## Support
For issues, contact: support@nexus.com
