# ConnectX

ConnectX is a bilingual English/Bengali social-network MVP with a modern neon-dark UI.

## Implemented in this repository
- Responsive React + Vite frontend
- English/Bengali language toggle
- Firebase Email/Password sign-up, sign-in and sign-out UI
- Firestore live public post feed
- Create public text posts
- Like/unlike and comments using Firestore subcollections
- Starter Firestore security rules

## Firebase setup
1. Create a Firebase project using the Spark plan.
2. Authentication → Sign-in method → enable Email/Password.
3. Create a Firestore database.
4. Copy the Firebase Web App config into `src/firebase.ts`.
5. Publish the repository's `firestore.rules` in Firebase Console → Firestore → Rules.

## Run locally
Requires Node.js 20+.
```bash
npm install
npm run dev
```
Build:
```bash
npm run build
```
Deploy the generated `dist/` folder to Cloudflare Pages Free.

## Not implemented yet
Password reset, profile editing, friends/following, private posts, real messaging, image/video uploads, Reels, push notifications, WebRTC calls, and secure admin moderation are not implemented. Do not present these as working features.

## Free tier
Cloudflare Pages and Firebase Spark offer free tiers with quotas. Keep Firebase billing disabled for a ₹0 budget. Firebase Storage and some server-side features may require a billing-enabled plan and are intentionally excluded.

Never commit passwords, service-account JSON, private API secrets, or user data.
