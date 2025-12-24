# MutualLink - Production-Ready Application

[![CI/CD](https://github.com/your-org/swift-voyager/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org/swift-voyager/actions)
[![Security](https://img.shields.io/badge/security-A+-green.svg)](DEPLOYMENT.md)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

AI-powered financial assistant for Old Mutual Namibia with enterprise-grade security.

## Features

### 🔒 Security (Enterprise-Grade)
- Security headers (HSTS, CSP, XSS protection)
- Rate limiting (IP-based, per-endpoint)
- CSRF protection
- Password policy enforcement  
- Bcrypt hashing (12 rounds)
- Email verification
- Password reset flow
- Multi-Factor Authentication (TOTP)
- Backup codes
- Audit logging

### 💬 Core Features
- AI chatbot powered by Groq (Llama 3.3 70B)
- Investment journey tracking
- Real-time conversation history
- Role-based access (Customer/Agent/Admin)
- Security dashboard
- Product knowledge base

### 📧 Communication
- Email service (Nodemailer)
- Professional email templates
- In-app notifications
- Login alerts
- Password change notifications

### 📤 File Management
- Avatar upload
- File validation (type, size)
- Secure storage
- Image optimization ready

### ⚡ Performance
- In-memory caching
- Rate limiting
- Optimized queries
- Image lazy loading
- Code splitting

### 🧪 Quality Assurance
- Unit tests (Jest)
- Test coverage reporting
- TypeScript strict mode
- ESLint configuration
- CI/CD pipeline (GitHub Actions)

## Quick Start

```bash
# Clone repository
git clone <repo-url>
cd swift-voyager

# Install dependencies
npm install

# Setup database
npx prisma migrate dev

# Configure environment
cp .env.example .env
# Edit .env with your credentials

# Start development server
npm run dev
```

Visit `http://localhost:3000`

## Documentation

- [API Documentation](API.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Privacy Policy](PRIVACY.md)
- [Terms of Service](TERMS.md)
- [User Guide](USER_GUIDE.md)

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Prisma + SQLite/PostgreSQL
- **Auth**: NextAuth.js
- **AI**: Groq SDK (Llama 3.3 70B)
- **Email**: Nodemailer
- **MFA**: OTPAuth + QRCode
- **Testing**: Jest + Testing Library
- **CI/CD**: GitHub Actions

## Security Features

✅ HTTPS Enforced
✅ Security Headers (HSTS, CSP, XSS)
✅ Rate Limiting
✅ CSRF Protection
✅ Password Hashing (bcrypt 12 rounds)
✅ Email Verification
✅ MFA (TOTP)
✅ Backup Codes
✅ Audit Logging
✅ PII Detection
✅ No Email Enumeration

## Development

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

**Recommended Platforms**:
- Vercel (easiest)
- AWS / Azure / GCP
- Docker containers
- VPS with PM2

## Environment Variables

Required:
- `DATABASE_URL` - Database connection
- `NEXTAUTH_SECRET` - Auth secret
- `SMTP_*` - Email configuration

Optional:
- `SENTRY_DSN` - Error tracking
- `NEXTAUTH_URL` - Production URL

## Testing

```bash
# Run all tests
npm test

# Generate coverage report
npm run test:watch
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

## License

MIT License - see [LICENSE](LICENSE) file

## Support

For issues and questions:
- GitHub Issues: [Create Issue](https://github.com/your-org/swift-voyager/issues)
- Email: ajshovaleka@gmail.com
- Documentation: [View Docs](API.md)

## Acknowledgments

- Old Mutual Namibia
- Groq for AI infrastructure or Gemini
- Next.js team
- Open source community

---

Built with ❤️ for Old Mutual Namibia
