# API Documentation

## Authentication Endpoints

### Register
```http
POST /api/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecureP@ssw0rd123",
  "name": "John Doe",
  "role": "CUSTOMER"
}
```

**Response**: `201 Created`
```json
{
  "user": {
    "id": "clx...",
    "email": "user@example.com",
    "role": "CUSTOMER"
  },
  "message": "Account created! Please check your email to verify your account."
}
```

**Rate Limit**: 3 requests per hour per IP

---

### Login
Handled by NextAuth - use signin endpoint

---

### Password Reset Request
```http
POST /api/auth/reset-password-request
Content-Type: application/json

{
  "email": "user@example.com"
}
```

**Response**: `200 OK`
```json
{
  "message": "If an account with that email exists, we sent a password reset link."
}
```

**Rate Limit**: 3 requests per hour per IP

---

### Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "abc123...",
  "password": "NewSecureP@ssw0rd123"
}
```

---

## MFA Endpoints

### Setup MFA
```http
POST /api/mfa/setup
Authorization: Bearer <session-token>
```

**Response**: `200 OK`
```json
{
  "secret": "JBSWY3DPEHPK3PXP",
  "qrCode": "data:image/png;base64,...",
  "backupCodes": ["ABCD-1234", "EFGH-5678", ...]
}
```

---

### Enable MFA
```http
POST /api/mfa/enable
Authorization: Bearer <session-token>
Content-Type: application/json

{
  "token": "123456"
}
```

---

### Disable MFA
```http
POST /api/mfa/disable
Authorization: Bearer <session-token>
```

---

## File Upload

### Upload Avatar
```http
POST /api/upload/avatar
Authorization: Bearer <session-token>
Content-Type: multipart/form-data

file: <image-file>
```

**Constraints**:
- Max size: 5MB
- Allowed types: JPEG, PNG, GIF, WebP

---

## Notifications

### Get Notifications
```http
GET /api/notifications
Authorization: Bearer <session-token>
```

**Response**:
```json
{
  "notifications": [...],
  "unreadCount": 5
}
```

---

### Mark as Read
```http
PATCH /api/notifications
Authorization: Bearer <session-token>
Content-Type: application/json

{
  "id": "notification-id",
  "read": true
}
```

---

## Chat

### Send Message
```http
POST /api/chat
Authorization: Bearer <session-token>
Content-Type: application/json

{
  "message": "Tell me about Unit Trusts",
  "conversationHistory": [...]
}
```

**Rate Limit**: 30 requests per minute

---

## Rate Limits

| Endpoint | Limit |
|----------|-------|
| General API | 100/min |
| Login | 5/15min |
| Signup | 3/hour |
| Password Reset | 3/hour |
| Chat | 30/min |

---

## Error Responses

All errors follow this format:
```json
{
  "error": "Error message",
  "details": ["Additional info..."]
}
```

**Status Codes**:
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Server Error
