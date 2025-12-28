# Nexus Platform - Backend API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "role": "investor",
    "name": "John Doe"
  }
  ```
- **Response:** `{ token, userId, message }`

#### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:** `{ token, userId, role }`

### Users

#### Get Profile
- **GET** `/users/:userId`
- **Auth:** Required

#### Update Profile
- **PUT** `/users/:userId`
- **Body:**
  ```json
  {
    "bio": "Bio text",
    "portfolio": ["project1", "project2"],
    "preferences": { "notifications": true }
  }
  ```

### Meetings

#### Schedule Meeting
- **POST** `/meetings`
- **Auth:** Required
- **Body:**
  ```json
  {
    "title": "Investment Discussion",
    "description": "Discussion about startup",
    "startTime": "2025-12-29T10:00:00Z",
    "endTime": "2025-12-29T11:00:00Z",
    "participants": ["userId1", "userId2"]
  }
  ```

#### Get Meetings
- **GET** `/meetings`
- **Auth:** Required

#### Update Meeting
- **PUT** `/meetings/:meetingId`
- **Auth:** Required

#### Cancel Meeting
- **DELETE** `/meetings/:meetingId`
- **Auth:** Required

### Documents

#### Upload Document
- **POST** `/documents`
- **Auth:** Required
- **Form Data:** `file`, `title`, `description`

#### Get Documents
- **GET** `/documents`
- **Auth:** Required

#### Get Document
- **GET** `/documents/:docId`
- **Auth:** Required

#### Update Document Status
- **PUT** `/documents/:docId/status`
- **Body:** `{ "status": "draft|reviewed|signed" }`

#### Sign Document
- **POST** `/documents/:docId/sign`
- **Body:** `{ "signatureData": "base64_string" }`

### Payments

#### Deposit
- **POST** `/payments/deposit`
- **Auth:** Required
- **Body:**
  ```json
  {
    "amount": 100,
    "paymentMethodId": "pm_xxx"
  }
  ```

#### Withdraw
- **POST** `/payments/withdraw`
- **Auth:** Required
- **Body:**
  ```json
  {
    "amount": 50,
    "bankAccountToken": "ba_xxx"
  }
  ```

#### Transfer
- **POST** `/payments/transfer`
- **Auth:** Required
- **Body:**
  ```json
  {
    "recipientId": "userId",
    "amount": 25,
    "description": "Investment"
  }
  ```

#### Transaction History
- **GET** `/payments/history`
- **Auth:** Required

## Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Error Response
```json
{
  "message": "Error description",
  "error": {}
}
