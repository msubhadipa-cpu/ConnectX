# ConnectX — social networking MVP

ConnectX is a responsive, bilingual (English + Bengali) social web-app starter with a neon-dark identity.

## Implemented
- Email/password account creation and sign-in through Firebase Authentication
- Logout and signed-in user state
- Live public post feed backed by Cloud Firestore
- Create public text posts
- Per-user likes stored as documents in a post subcollection
- Comments stored in Firestore and loaded when a post's comments are opened
- Responsive mobile/desktop UI and English/Bengali toggle

## Not implemented yet
Private messaging, friends/following, photo/video uploads, Reels, push notifications, voice/video calling, search, and a secure role-based admin dashboard are not implemented. Some navigation labels are placeholders. This MVP is not production-ready until missing features, moderation, abuse controls, privacy review, and security tests are completed.

## Requirements
- Node.js 20+
- Firebase project on the Spark (free) plan

## Firebase setup
1. Create a Firebase project.
2. Authentication → Sign-in method: enable **Email/Password**.
3. Create a Firestore database.
4. Project settings → Your apps: register a Web App.
5. Copy the Firebase Web App config into `src/firebase.ts`, replacing the `YOUR_*` placeholders.
6. Firestore → Rules: publish the rules from `firestore.rules`.

The Web App config is intended for browser use. Never put service-account JSON or Admin SDK secrets in this repository. Firestore rules are a starter baseline; review and test before inviting real users.

## Run and build
```bash
npm install
npm run dev
npm run build
```
Production output: `dist/`.

## Free public hosting with Cloudflare Pages
1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git.
2. Select `msubhadipa-cpu/ConnectX`.
3. Production branch: `main`.
4. Build command: `npm run build`.
5. Build output directory: `dist`.
6. Deploy. Cloudflare provides a public `*.pages.dev` address.

Keep Firebase billing disabled for a ₹0 budget. Firebase Spark and Cloudflare Free have quotas and feature limits. This MVP uses Authentication and Firestore only; Firebase Storage and Cloud Functions are not required.

## Security and operations
- Never commit passwords, private API keys, service-account files, or user data.
- Add your Cloudflare Pages domain to Firebase Authentication authorized domains.
- Test signup, login, logout, post creation, likes, and comments with two separate accounts.
- Configure App Check, abuse reporting, moderation, account deletion, and stronger safeguards before public launch.
