import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Firebase Web App configuration. These values identify the client app;
// protect your data with Firebase Authentication and Firestore Security Rules.
const config = {
  apiKey: "AIzaSyDnk5iG9zE6geQJGq8VJvN82f32upqh-08",
  authDomain: "connectx-d4f3f.firebaseapp.com",
  projectId: "connectx-d4f3f",
  storageBucket: "connectx-d4f3f.firebasestorage.app",
  messagingSenderId: "292660845703",
  appId: "1:292660845703:web:4745d8fb0f6e90b1cc6c22",
  measurementId: "G-QSX704Z9WD"
};

export const firebaseReady = true;
const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
