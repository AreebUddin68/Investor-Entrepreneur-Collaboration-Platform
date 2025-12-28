# API Testing Guide

## Using Postman

### 1. Import Collection
```json
{
  "info": {
    "name": "Nexus API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  }
}
```

### 2. Create Environment Variables
```
{
  "base_url": "http://localhost:5000/api",
  "token": ""
}
```

## Test Cases

### Authentication
```
POST /auth/register
{
  "email": "test@example.com",
  "password": "SecurePass123!",
  "name": "Test User",
  "role": "investor"
}

POST /auth/login
{
  "email": "test@example.com",
  "password": "SecurePass123!"
}
```

### Meetings
```
POST /meetings
Authorization: Bearer {{token}}
{
  "title": "Investment Meeting",
  "description": "Discuss startup funding",
  "startTime": "2025-12-30T10:00:00Z",
  "endTime": "2025-12-30T11:00:00Z",
  "participants": ["userId1", "userId2"]
}
```

### Payments
```
POST /payments/deposit
Authorization: Bearer {{token}}
{
  "amount": 100,
  "paymentMethodId": "pm_test_visa"
}
```

## Automated Testing

### Jest Configuration
```bash
npm install --save-dev jest ts-jest @types/jest
```

### Run Tests
```bash
npm test
```

## Load Testing with Apache Bench
```bash
ab -n 1000 -c 10 http://localhost:5000/health
