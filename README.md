# Nexus Backend - Investor & Entrepreneur Collaboration Platform

A production-ready Node.js/Express backend API for the Nexus platform, enabling secure collaboration between investors and entrepreneurs.

## Features

✅ **Authentication & Authorization**
- JWT-based authentication
- Role-based access control (Investor/Entrepreneur)
- Two-factor authentication (2FA) with OTP
- Secure password hashing with bcryptjs

✅ **Meeting Scheduling**
- Schedule and manage meetings
- Automatic conflict detection
- Real-time notifications
- Meeting history tracking

✅ **Video Calling**
- WebRTC signaling server with Socket.IO
- Real-time video/audio communication
- Meeting room management
- Connection state tracking

✅ **Document Management**
- Document upload and storage
- Version control
- E-signature support
- Document status tracking (Draft/Reviewed/Signed)

✅ **Payment System**
- Stripe integration for deposits
- Peer-to-peer fund transfers
- Withdrawal management
- Transaction history

✅ **Security**
- Rate limiting on sensitive endpoints
- CORS protection
- Input validation and sanitization
- SQL injection prevention
- NoSQL injection prevention
- Security headers with Helmet

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 5.x
- **Database**: MongoDB 7.0
- **Real-time**: Socket.IO 4.x
- **Authentication**: JWT + bcryptjs
- **Payments**: Stripe API
- **File Upload**: Multer
- **Security**: Helmet, express-mongo-sanitize
- **Validation**: express-validator
- **Language**: TypeScript

## Installation

### Prerequisites
- Node.js 18 or higher
- MongoDB running locally or connection string
- Stripe account (sandbox mode)

### Setup Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd nexus-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env .env.local
# Edit .env.local with your credentials
```

4. **Start development server**
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/request-otp` - Request OTP for 2FA
- `POST /api/auth/verify-otp` - Verify OTP

### Users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/:userId` - Update user profile

### Meetings
- `POST /api/meetings` - Schedule meeting
- `GET /api/meetings` - Get user meetings
- `PUT /api/meetings/:meetingId` - Update meeting
- `DELETE /api/meetings/:meetingId` - Cancel meeting

### Documents
- `POST /api/documents` - Upload document
- `GET /api/documents` - Get user documents
- `GET /api/documents/:docId` - Get document details
- `PUT /api/documents/:docId/status` - Update document status
- `POST /api/documents/:docId/sign` - Sign document

### Payments
- `POST /api/payments/deposit` - Deposit funds
- `POST /api/payments/withdraw` - Withdraw funds
- `POST /api/payments/transfer` - Transfer funds to user
- `GET /api/payments/history` - Get transaction history

### Health Check
- `GET /health` - Server health status

## Development

### Run Tests
```bash
npm test
```

### Run in Watch Mode
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Docker

### Build Docker Image
```bash
docker build -t nexus-backend:latest .
```

### Run with Docker Compose
```bash
docker-compose up -d
```

## Deployment

### Render
1. Push to GitHub
2. Connect repository to Render
3. Configure environment variables
4. Deploy automatically

### Heroku
```bash
heroku create nexus-backend
heroku config:set JWT_SECRET="your_secret"
git push heroku main
```

### AWS EC2
1. Launch Ubuntu instance
2. Install Node.js and MongoDB
3. Clone repository
4. Configure environment
5. Use PM2 for process management

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## API Documentation

### Swagger/OpenAPI
Once running, visit: `http://localhost:5000/api-docs`

### Postman
Import the Postman collection from `postman_collection.json`

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 5000) |
| `NODE_ENV` | Environment (development/production) | Yes |
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | JWT signing secret | Yes |
| `STRIPE_SECRET_KEY` | Stripe API secret key | Yes |
| `CLIENT_URL` | Frontend URL for CORS | Yes |
| `EMAIL_USER` | Email for OTP sending | No |
| `EMAIL_PASSWORD` | Email app password | No |

## Project Structure

```
src/
├── config/
│   ├── database.ts       # MongoDB setup
│   └── swagger.ts        # API documentation
├── middleware/
│   ├── auth.ts           # JWT authentication
│   ├── authenticate.ts   # Auth middleware
│   ├── errorHandler.ts   # Global error handler
│   ├── rateLimiter.ts    # Rate limiting
│   ├── security.ts       # Security headers
│   └── validation.ts     # Input validation
├── routes/
│   ├── auth.ts           # Authentication endpoints
│   ├── users.ts          # User management endpoints
│   ├── meetings.ts       # Meeting scheduling endpoints
│   ├── documents.ts      # Document management endpoints
│   └── payments.ts       # Payment endpoints
├── utils/
│   ├── logger.ts         # Logging utility
│   ├── otp.ts            # OTP generation/verification
│   └── validation.ts     # Validation helpers
└── server.ts             # Express app setup
```

## Security Considerations

- All passwords are hashed with bcryptjs (10 salt rounds)
- JWTs expire after 7 days
- Rate limiting prevents brute force attacks
- Input is validated and sanitized
- MongoDB injection is prevented
- CORS is configured for specific origins
- Security headers are set with Helmet

## Testing

### Test Authentication
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "SecurePass123!",
    "name": "Test User",
    "role": "investor"
  }'
```

### Test Health Check
```bash
curl http://localhost:5000/health
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI format
- Verify connection credentials

### JWT Token Issues
- Ensure JWT_SECRET is set
- Check token format in Authorization header
- Verify token hasn't expired

### Stripe Payment Fails
- Use sandbox keys in development
- Check Stripe account credentials
- Verify payment method is valid

## Support & Contact

For issues or questions:
- Create GitHub issue
- Contact: support@nexus.com
- Documentation: See DEPLOYMENT.md and TESTING.md

## License

MIT License - See LICENSE file for details

## Contributors

Backend Development Team - Nexus Platform Internship
