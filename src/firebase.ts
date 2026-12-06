import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Replace these placeholders with your Firebase Web App config.
// Never put Firebase Admin SDK credentials or private server secrets here.
const config = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
export const firebaseReady = Boolean(config.apiKey && config.apiKey !== "YOUR_API_KEY" && config.projectId !== "YOUR_PROJECT_ID");
const app = firebaseReady ? initializeApp(config) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
