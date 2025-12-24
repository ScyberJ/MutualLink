# Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL or SQLite database
- SMTP server credentials
- Domain with HTTPS

## Environment Variables

Create `.env.production`:

```env
# Database
DATABASE_URL="postgresql://user:pass@host:5432/dbname"

# NextAuth
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=<sendgrid-api-key>
SMTP_FROM="MutualLink" <noreply@yourdomain.com>

# Optional: Monitoring
SENTRY_DSN=<your-sentry-dsn>
```

## Database Setup

```bash
# Run migrations
npx prisma migrate deploy

# Generate Prisma Client
npx prisma generate
```

## Build

```bash
npm run build
```

## Deployment Options

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### PM2 (VPS)

```bash
npm install -g pm2
pm2 start npm --name "mutuallink" -- start
pm2 save
pm2 startup
```

## Post-Deployment

1. Test all flows (registration, login, password reset)
2. Verify email delivery
3. Test MFA setup
4. Check security headers
5. Monitor error rates
6. Set up backups

## Monitoring

- Set up Sentry for error tracking
- Configure uptime monitoring
- Enable application logging
- Set up database backups

## Security Checklist

- [ ] HTTPS enforced
- [ ] Environment variables secured
- [ ] Database backups configured
- [ ] Rate limiting active
- [ ] Security headers verified
- [ ] Email templates tested
- [ ] MFA working end-to-end
- [ ] CSRF protection active
- [ ] Password policy enforced
- [ ] Audit logging enabled
