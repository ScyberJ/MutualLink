# Quick Start Guide - MutualLink

Follow these steps to start and access the MutualLink application.

## Prerequisites
- Node.js installed (which you have).

## 1. Start the Application
Open your terminal in the project folder `c:\Users\imanu\.gemini\antigravity\playground\swift-voyager` and run:

```powershell
npm run dev
```

You should see output indicating the server is running, usually at `http://localhost:3000`.

## 2. Accessing the App
Open your web browser and navigate to:
**[http://localhost:3000](http://localhost:3000)**

## 3. How to Use
1. **Landing Page**: You will see the main "MutualLink" landing page.
2. **Register**: Click "Get Started" to create a new account.
   - **Name**: Any name (e.g., "John Doe")
   - **Email**: Any email (e.g., "john@example.com")
   - **Password**: Any password (e.g., "password123")
   - **Role**: Select "Customer" to try the main features, or "Admin" to see the security dashboard.
3. **Login**: Use your new credentials to sign in.
4. **Dashboard**:
   - **Customer**: View your portfolio and click "Start Session" to chat.
   - **Admin/Agent**: View respective dashboards.
5. **Chat**:
   - Ask: *"I want to start a unit trust"* (Watch the progress bar appear!)
   - Ask: *"What is a MAX investment?"*
   - Test Security: Type a fake 13-digit ID number to see the blocker work.

## Troubleshooting
- If the database complains, run: `npx prisma db push`
- If the port 3000 is taken, Next.js will usually try 3001. Check the terminal output.
