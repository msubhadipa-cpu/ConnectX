# ConnectX

A bilingual English/Bengali social-network web app starter with a modern neon-dark UI and glowing X identity.

## Run locally
Requires Node.js 20+.
```bash
npm install
npm run dev
```
Build for hosting:
```bash
npm run build
```
Upload the generated `dist/` folder to Cloudflare Pages Free.

## Firebase setup
1. Create a Firebase project on the Spark plan.
2. Enable Email/Password Authentication and create Firestore.
3. Copy your Firebase Web App config into `src/firebase.ts`.
4. Deploy `firestore.rules` from Firebase Console.

## Current status
This is an early frontend MVP starter. The social feed composer and like interactions are currently local preview state; they are not yet saved to Firestore. Authentication, real persistent posts, chat, photo/video uploads, Reels, notifications, WebRTC calling and secure admin moderation still need implementation and testing.

## Free-plan note
Cloudflare Pages and Firebase Spark offer free tiers with quotas. Keep Firebase billing disabled for a ₹0 budget. Firebase Storage and some server-side features may require billing-enabled plans, so they are not included here.

Never commit passwords, service-account JSON, private API secrets, or user data.
